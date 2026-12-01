"""STUDYHUB Liqui Task 5 (Labs & Exam) Chromium Playwright smoke gate."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

from playwright.sync_api import sync_playwright


def launch_chromium(p: Any) -> Any:
    for kwargs in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    return p.chromium.launch()


def assert_no_horizontal_overflow(page: Any, label: str) -> None:
    ov = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
    assert ov <= 0, f"[{label}] Horizontal overflow detected: +{ov}px"
    clipped = page.evaluate(
        """() => {
            const vw = window.innerWidth;
            const bad = [];
            for (const el of document.querySelectorAll('[role="tabpanel"]:not([hidden]) h1, [role="tabpanel"]:not([hidden]) h2, [role="tabpanel"]:not([hidden]) input, [role="tabpanel"]:not([hidden]) .rounded-2xl')) {
                const r = el.getBoundingClientRect();
                if (r.width > 0 && r.height > 0 && r.right > vw + 1) {
                    bad.push(`${el.tagName}.${String(el.className).slice(0, 40)} right=${Math.round(r.right)}>${vw}`);
                }
            }
            return bad;
        }"""
    )
    assert not clipped, f"[{label}] Element width exceeds viewport {clipped}"


def pick_course(page: Any, pattern: str) -> None:
    page.get_by_test_id("global-course-select").click()
    page.wait_for_timeout(160)
    page.get_by_role("option", name=re.compile(pattern, re.I)).click()
    page.wait_for_timeout(280)


def run_task5_smoke(url: str, screenshot_dir: Path | None = None) -> None:
    if screenshot_dir:
        screenshot_dir.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = launch_chromium(p)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        console_errors: list[str] = []
        page.on("pageerror", lambda err: console_errors.append(str(err)))
        page.on(
            "console",
            lambda msg: console_errors.append(f"{msg.text} ({msg.location})")
            if msg.type == "error"
            and "favicon.ico" not in str(msg.location)
            and "Failed to fetch" not in msg.text
            and "ERR_FAILED" not in msg.text
            else None,
        )

        # 1. Labs Desktop & Mobile (1440, 768, 390, 320): Select lab switcher, Escape focus, Physics empty/negative input
        page.goto(url, wait_until="networkidle")
        page.evaluate(
            """() => {
                localStorage.setItem('studyhub_global_v2', JSON.stringify({
                    activeRoute: 'labs',
                    activeCourseId: 'epn1096',
                    focusMode: false,
                    streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: null },
                    dailyActivityByDate: {},
                    dailyGoalTarget: 5,
                    examAttempts: [],
                }));
            }"""
        )
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(240)

        lab_select = page.get_by_role("combobox", name=re.compile("Chọn phòng Lab", re.I))
        lab_select.wait_for(state="visible", timeout=4000)
        lab_select.focus()
        lab_select.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("Mạch điện", re.I)).click()
        page.wait_for_timeout(220)

        # Escape focus return check on Lab Select
        lab_select.focus()
        lab_select.click()
        page.wait_for_timeout(120)
        page.keyboard.press("Escape")
        page.wait_for_timeout(180)
        assert (
            page.evaluate("() => document.activeElement?.getAttribute('aria-label') || ''")
            .lower()
            .startswith("chọn phòng lab")
        ), "Lab Select did not return focus after Escape"

        # Empty & negative numeric input on Physics Circuits
        e_right = page.get_by_label(re.compile(r"E_phải \(V\)", re.I))
        e_right.fill("")
        assert e_right.input_value() == "", "Empty numeric draft snapped back"
        e_right.fill("-")
        assert e_right.input_value() == "-", "Negative sign draft snapped back"
        e_right.fill("-4")
        assert e_right.input_value() == "-4"
        assert page.get_by_text(re.compile(r"1\.625 A")).first.is_visible(), "Missing updated 1.625 A output"

        for vw, vh in ((1440, 900), (768, 1024), (390, 844), (320, 568)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(140)
            assert_no_horizontal_overflow(page, f"labs-epn1096-{vw}")

        if screenshot_dir:
            page.set_viewport_size({"width": 1440, "height": 900})
            page.wait_for_timeout(100)
            page.screenshot(path=str(screenshot_dir / "task5-labs-desktop.png"))
            page.set_viewport_size({"width": 390, "height": 844})
            page.wait_for_timeout(100)
            page.screenshot(path=str(screenshot_dir / "task5-labs-mobile.png"))

        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(100)

        # Check remaining Labs courses on desktop & 390px mobile
        for course_pat, tag in (
            ("Cơ sở dữ liệu", "is2099"),
            ("Xác suất Thống kê", "mat1052"),
            ("CTDL", "int2210"),
        ):
            pick_course(page, course_pat)
            assert_no_horizontal_overflow(page, f"labs-{tag}-1440")
            page.set_viewport_size({"width": 390, "height": 844})
            page.wait_for_timeout(120)
            assert_no_horizontal_overflow(page, f"labs-{tag}-390")
            page.set_viewport_size({"width": 1440, "height": 900})
            page.wait_for_timeout(100)

        # Verify PHI1002 Recall Lab keeps streak at 0
        pick_course(page, "CNXHKH")
        q_select = page.get_by_role("combobox", name=re.compile("Chọn câu ôn trong ngân hàng", re.I))
        q_select.wait_for(state="visible", timeout=4000)
        q_select.click()
        page.wait_for_timeout(140)
        page.get_by_role("option", name=re.compile("Câu 5", re.I)).click()
        page.wait_for_timeout(160)
        hub_after_lab = json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))
        assert sum(hub_after_lab.get("dailyActivityByDate", {}).values()) == 0, "Labs incremented Study Streak!"

        # 2. Static Exam Arena (IS2099): timer + draft + switch paper -> AlertDialog Cancel preserves timer/draft -> Confirm resets
        pick_course(page, "Cơ sở dữ liệu")
        page.get_by_role("tab", name=re.compile("^Luyện đề$", re.I)).click()
        page.wait_for_timeout(350)

        page.get_by_role("button", name=re.compile("Bắt đầu bấm giờ", re.I)).click()
        page.wait_for_timeout(1100)
        draft_area = page.get_by_placeholder(re.compile("Nháp lời giải hoặc ghi chú", re.I)).first
        draft_area.fill("Nháp kiểm thử Hủy đổi đề")

        paper_select = page.get_by_role("combobox", name=re.compile("Chọn đề thi", re.I))
        paper_select.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("ĐỀ MẪU 02", re.I)).click()

        adlg = page.get_by_role("alertdialog")
        adlg.wait_for(state="visible", timeout=3000)
        adlg.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        adlg.wait_for(state="detached", timeout=3000)

        assert "ĐỀ MẪU 01" in (paper_select.text_content() or ""), "Paper switched despite Cancel"
        assert draft_area.input_value() == "Nháp kiểm thử Hủy đổi đề", "Draft lost on Cancel"
        timer_before = page.get_by_test_id("static-exam-timer").text_content()
        page.wait_for_timeout(1100)
        timer_after = page.get_by_test_id("static-exam-timer").text_content()
        assert timer_before != timer_after, f"Timer stopped running after Cancel: {timer_before} -> {timer_after}"

        # Confirm switch to ĐỀ MẪU 02 -> resets cleanly
        paper_select.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("ĐỀ MẪU 02", re.I)).click()
        adlg2 = page.get_by_role("alertdialog")
        adlg2.wait_for(state="visible", timeout=3000)
        adlg2.get_by_role("button", name=re.compile("Xác nhận đổi đề", re.I)).click()
        adlg2.wait_for(state="detached", timeout=3000)
        assert "ĐỀ MẪU 02" in (paper_select.text_content() or ""), "Paper did not switch on Confirm"

        # 3. PHI1002 2/9 Essay Exam: RadioGroup mode -> Start -> AlertDialog redraw Cancel -> Submit -> Offline network error -> Self-grade fallback -> Save once across reload -> Dashboard history
        pick_course(page, "CNXHKH")
        page.get_by_text(re.compile("Luyện đề có gợi ý", re.I)).first.click()
        page.get_by_role("button", name=re.compile("Bắt đầu làm đề", re.I)).click()
        page.wait_for_timeout(200)

        editors = page.locator('[contenteditable="true"]')
        assert editors.count() == 2, f"Expected 2 TipTap editors, got {editors.count()}"
        editors.nth(0).click()
        page.keyboard.type("Bài viết tự luận 1 offline.")
        editors.nth(1).click()
        page.keyboard.type("Bài viết tự luận 2 offline.")

        # AlertDialog Cancel on Bốc đề mới preserves draft
        page.get_by_role("button", name=re.compile("Bốc đề mới", re.I)).click()
        redraw_dlg = page.get_by_role("alertdialog")
        redraw_dlg.wait_for(state="visible", timeout=3000)
        redraw_dlg.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        redraw_dlg.wait_for(state="detached", timeout=3000)
        assert "Bài viết tự luận 1 offline." in (editors.nth(0).text_content() or "")

        # Abort /api/grade-essay to simulate offline network error
        page.route("**/api/grade-essay", lambda route: route.abort("failed"))
        page.get_by_role("button", name=re.compile("^Nộp bài$", re.I)).click()
        page.wait_for_timeout(150)
        page.get_by_role("button", name=re.compile("Chấm toàn bài bằng Groq", re.I)).click()
        page.get_by_role("button", name=re.compile("Thử lại", re.I)).first.wait_for(state="visible", timeout=5000)

        # Self-grade both cards via forced self-grade fallback
        cards = page.get_by_test_id("exam-question-card")
        for i in range(cards.count()):
            card = cards.nth(i)
            card.get_by_role("button", name=re.compile("^Đạt đủ", re.I)).first.click()
            card.get_by_role("button", name=re.compile("Xác nhận điểm tự chấm", re.I)).click()

        save_btn = page.get_by_role("button", name=re.compile("^Lưu kết quả$", re.I))
        save_btn.wait_for(state="visible", timeout=3000)
        save_btn.click()
        page.wait_for_timeout(250)

        # Reload -> no duplicate save, attempt persists
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(300)
        hub_after_reload = json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))
        assert len(hub_after_reload.get("examAttempts", [])) == 1, (
            f"Expected 1 exam attempt after reload, got {hub_after_reload.get('examAttempts')}"
        )

        # Check Dashboard history
        page.get_by_role("tab", name=re.compile("^Tiến độ$", re.I)).click()
        page.wait_for_timeout(350)
        assert page.get_by_text(re.compile("cnxhkh-random", re.I)).first.is_visible(), (
            "PHI1002 exam attempt missing from Dashboard history"
        )

        for vw, vh in ((1440, 900), (390, 844), (320, 568)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(120)
            assert_no_horizontal_overflow(page, f"exam-dashboard-{vw}")

        if screenshot_dir:
            page.set_viewport_size({"width": 1440, "height": 900})
            page.get_by_role("tab", name=re.compile("^Luyện đề$", re.I)).click()
            page.wait_for_timeout(300)
            page.screenshot(path=str(screenshot_dir / "task5-exam-desktop.png"))

        assert not console_errors, f"Console errors during Task 5 smoke: {console_errors}"
        browser.close()
    print("TASK5_SMOKE_PASS")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5198")
    parser.add_argument("--screenshot-dir", default="")
    args = parser.parse_args()
    try:
        sdir = Path(args.screenshot_dir) if args.screenshot_dir else None
        run_task5_smoke(args.url, sdir)
        return 0
    except Exception as exc:
        print(f"TASK5_SMOKE_FAIL: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

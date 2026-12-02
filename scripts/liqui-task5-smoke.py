"""STUDYHUB Liqui Task 5 (Labs & Exam) Chromium Playwright smoke & regression gate."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

from playwright.sync_api import sync_playwright


def launch_chromium(p: Any) -> Any:
    for kwargs in ({"channel": "chrome"}, {}, {"channel": "msedge"}):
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


def audit_workbench_tabs(page: Any, label: str) -> list[dict[str, Any]]:
    """Verify every workbench tab inside the active Labs scene panel has a unique tabpanel + aria-labelledby + hidden inactive state."""
    audit = page.evaluate(
        """() => {
            const scenePanel = document.querySelector('#lq-scene-panel-labs');
            if (!scenePanel) return { error: 'Missing #lq-scene-panel-labs' };
            const tabs = [...scenePanel.querySelectorAll('[role="tab"]')];
            const out = [];
            for (const tab of tabs) {
                const cid = tab.getAttribute('aria-controls');
                const matches = cid ? [...document.querySelectorAll('#' + CSS.escape(cid))] : [];
                const panel = matches.length === 1 ? matches[0] : null;
                const selected = tab.getAttribute('aria-selected') === 'true';
                const hidden = panel ? panel.hasAttribute('hidden') : null;
                const labelledBy = panel ? (panel.getAttribute('aria-labelledby') || '') : '';
                const focusableInHidden = panel && hidden
                    ? [...panel.querySelectorAll('button, input, select, textarea, [tabindex]')].filter(el => el.offsetParent !== null).length
                    : 0;
                out.push({
                    text: (tab.textContent || '').trim(),
                    tabId: tab.id,
                    ariaControls: cid,
                    targetCount: matches.length,
                    role: panel ? panel.getAttribute('role') : null,
                    selected,
                    hidden,
                    labelledByHasTabId: Boolean(tab.id && labelledBy.includes(tab.id)),
                    focusableInHidden,
                    activeHasText: panel && !hidden ? (panel.textContent || '').trim().length > 0 : true,
                });
            }
            return { tabs: out };
        }"""
    )
    assert "error" not in audit, f"[{label}] {audit}"
    tabs = audit["tabs"]
    assert len(tabs) >= 2, f"[{label}] Expected >= 2 workbench tabs, got {tabs}"
    for t in tabs:
        assert t["ariaControls"], f"[{label}] Tab '{t['text']}' missing aria-controls"
        assert t["targetCount"] == 1, f"[{label}] Tab '{t['text']}' aria-controls count={t['targetCount']}"
        assert t["role"] == "tabpanel", f"[{label}] Target is not role=tabpanel: {t}"
        assert t["labelledByHasTabId"], f"[{label}] Tabpanel missing aria-labelledby for '{t['text']}'"
        assert t["hidden"] == (not t["selected"]), f"[{label}] Hidden mismatch on '{t['text']}': {t}"
        assert t["focusableInHidden"] == 0, f"[{label}] Hidden panel kept visible focusable controls: {t}"
        assert t["activeHasText"], f"[{label}] Active panel empty for '{t['text']}'"
    return tabs


def measure_number_fields(page: Any) -> list[dict[str, Any]]:
    return page.evaluate(
        """() => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            return [...document.querySelectorAll('[role="tabpanel"]:not([hidden]) input[aria-label]')].map(inp => {
                const r = inp.getBoundingClientRect();
                const cs = getComputedStyle(inp);
                const pl = parseFloat(cs.paddingLeft) || 0;
                const pr = parseFloat(cs.paddingRight) || 0;
                const contentWidth = Math.max(0, r.width - pl - pr);
                let textWidth = 0;
                if (ctx) {
                    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
                    textWidth = ctx.measureText(inp.value || '').width;
                }
                return {
                    label: inp.getAttribute('aria-label'),
                    value: inp.value,
                    width: Math.round(r.width * 10) / 10,
                    contentWidth: Math.round(contentWidth * 10) / 10,
                    textWidth: Math.round(textWidth * 10) / 10,
                    scrollWidth: inp.scrollWidth,
                    clientWidth: inp.clientWidth,
                };
            });
        }"""
    )


def pick_course(page: Any, pattern: str) -> None:
    nav = page.get_by_role("navigation", name="Điều hướng phân khu STUDYHUB")
    previous_tab = nav.locator('[role="tab"][aria-selected="true"]').get_attribute("aria-label")
    if previous_tab != "Học tập":
        nav.get_by_role("tab", name="Học tập", exact=True).click()
    page.get_by_test_id("global-course-select").click()
    page.wait_for_timeout(160)
    page.get_by_role("option", name=re.compile(pattern, re.I)).click()
    if previous_tab and previous_tab != "Học tập":
        nav.get_by_role("tab", name=previous_tab, exact=True).click()
    page.wait_for_timeout(280)


def pick_lab(page: Any, pattern: str) -> None:
    lab_select = page.get_by_role("combobox", name=re.compile("Chọn phòng Lab", re.I))
    lab_select.wait_for(state="visible", timeout=4000)
    lab_select.click()
    page.wait_for_timeout(150)
    page.get_by_role("option", name=re.compile(pattern, re.I)).click()
    page.wait_for_timeout(220)


def run_task5_smoke(url: str, screenshot_dir: Path | None = None) -> None:
    if screenshot_dir:
        screenshot_dir.mkdir(parents=True, exist_ok=True)

    summary: dict[str, Any] = {}

    with sync_playwright() as p:
        browser = launch_chromium(p)
        summary["browserVersion"] = browser.version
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

        # 1. Labs EPN1096: Select switcher, Escape focus return, Physics signed input, all 4 Physics Tabs ARIA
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

        audit_workbench_tabs(page, "epn1096-electrostatics")
        pick_lab(page, "Mạch điện")
        audit_workbench_tabs(page, "epn1096-circuits")

        lab_select = page.get_by_role("combobox", name=re.compile("Chọn phòng Lab", re.I))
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

        e_right = page.get_by_label(re.compile(r"E_phải \(V\)", re.I))
        e_right.fill("")
        assert e_right.input_value() == "", "Empty numeric draft snapped back"
        e_right.fill("-")
        assert e_right.input_value() == "-", "Negative sign draft snapped back"
        e_right.fill("-4")
        assert e_right.input_value() == "-4"
        assert page.get_by_text(re.compile(r"1\.625 A")).first.is_visible(), "Missing updated 1.625 A output"

        pick_lab(page, "Từ trường|Điện từ")
        audit_workbench_tabs(page, "epn1096-em")
        pick_lab(page, "Quang học")
        audit_workbench_tabs(page, "epn1096-optics")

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

        # 2. IS2099 Normalization Tabs + INT2210 (Linear, SortHeap, TreeHash) Tabs ARIA + 320px scroll
        pick_course(page, "Cơ sở dữ liệu")
        pick_lab(page, "Phụ thuộc hàm|Chuẩn hóa")
        audit_workbench_tabs(page, "is2099-normalization")
        assert_no_horizontal_overflow(page, "labs-is2099-1440")
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(120)
        assert_no_horizontal_overflow(page, "labs-is2099-320")
        norm_scroll = page.evaluate(
            "() => { const el = document.querySelector('[data-testid=\"norm-tabs-scroll\"]'); return el ? { sw: el.scrollWidth, cw: el.clientWidth } : null; }"
        )
        assert norm_scroll and norm_scroll["cw"] <= 320 and norm_scroll["sw"] > norm_scroll["cw"], (
            f"Normalization tabs did not scroll inside container at 320px: {norm_scroll}"
        )
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(100)

        pick_course(page, "CTDL")
        audit_workbench_tabs(page, "int2210-linear")
        pick_lab(page, "Sắp xếp")
        audit_workbench_tabs(page, "int2210-sort-heap")
        pick_lab(page, "Cây")
        audit_workbench_tabs(page, "int2210-tree-hash")
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(120)
        assert_no_horizontal_overflow(page, "labs-int2210-320")
        tree_scroll = page.evaluate(
            "() => { const el = document.querySelector('[data-testid=\"dsa-tree-tabs-scroll\"]'); return el ? { sw: el.scrollWidth, cw: el.clientWidth } : null; }"
        )
        assert tree_scroll and tree_scroll["cw"] <= 320 and tree_scroll["sw"] > tree_scroll["cw"], (
            f"DSA Tree tabs did not scroll inside container at 320px: {tree_scroll}"
        )
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(100)

        # 3. MAT1052 Labs: DescriptiveStats Tabs (arrows, click, preserve input), Distribution & Inference Tabs + 320/390px NumberField
        pick_course(page, "Xác suất Thống kê")
        desc_tabs = audit_workbench_tabs(page, "mat1052-descriptive")
        # Edit Boxplot sample list, navigate tabs via ArrowRight, verify content + return keeps input
        sample_box = page.locator('#lq-scene-panel-labs input[type="text"]').first
        sample_box.fill("10, 12, 14, 16, 18")
        ols_tab = page.locator('#lq-scene-panel-labs [role="tab"]', has_text="Boxplot")
        ols_tab.focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(100)
        assert page.evaluate("() => document.activeElement?.textContent?.trim()") == "Hồi quy OLS"
        page.keyboard.press("Enter")
        page.wait_for_timeout(140)
        assert page.locator('#lq-scene-panel-labs [role="tab"][aria-selected="true"]').text_content() == "Hồi quy OLS"
        audit_workbench_tabs(page, "mat1052-descriptive-ols")
        page.locator('#lq-scene-panel-labs [role="tab"]', has_text="Boxplot").click()
        page.wait_for_timeout(120)
        assert sample_box.input_value() == "10, 12, 14, 16, 18", "Descriptive input lost across tab switch"

        # Distribution Simulator Normal mode at 320px & 390px
        pick_lab(page, "Phân phối|Nhị thức")
        audit_workbench_tabs(page, "mat1052-distribution")
        page.locator('#lq-scene-panel-labs [role="tab"]', has_text="Chuẩn").click()
        page.wait_for_timeout(160)

        dist_measurements: dict[int, list[dict[str, Any]]] = {}
        for vw, vh in ((320, 568), (390, 844)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(150)
            assert_no_horizontal_overflow(page, f"mat1052-normal-{vw}")
            m = measure_number_fields(page)
            dist_measurements[vw] = m
            for item in m:
                assert item["contentWidth"] >= max(item["textWidth"] + 8, 60), (
                    f"Distribution NumberField clipped at {vw}px: {item}"
                )

        # At 320px: test negative, decimal, clear/retype, blur, stepper button & keyboard ArrowUp/ArrowDown
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(120)
        page.get_by_role("textbox", name="Cận dưới a", exact=True).scroll_into_view_if_needed()
        if screenshot_dir:
            page.screenshot(path=str(screenshot_dir / "task5-mat1052-normal-320.png"))

        mu_inp = page.get_by_role("textbox", name="μ (Trung bình)", exact=True)
        mu_inp.fill("-2.5")
        mu_inp.blur()
        page.wait_for_timeout(80)
        assert mu_inp.input_value() == "-2.5", f"Negative decimal μ failed: {mu_inp.input_value()}"

        bound_a = page.get_by_role("textbox", name="Cận dưới a", exact=True)
        bound_a.fill("")
        bound_a.fill("-1.5")
        bound_a.blur()
        page.wait_for_timeout(80)
        assert bound_a.input_value() == "-1.5"

        page.get_by_role("button", name="Tăng cận trên b", exact=True).click()
        page.wait_for_timeout(80)
        bound_b = page.get_by_role("textbox", name="Cận trên b", exact=True)
        assert float(bound_b.input_value()) > 1.96, f"Increment b failed: {bound_b.input_value()}"
        bound_b.focus()
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(80)
        assert abs(float(bound_b.input_value()) - 1.96) < 0.05

        dist_scroll = page.evaluate(
            "() => { const el = document.querySelector('[data-testid=\"distribution-tabs-scroll\"]'); return el ? { sw: el.scrollWidth, cw: el.clientWidth } : null; }"
        )
        assert dist_scroll and dist_scroll["cw"] <= 320 and dist_scroll["sw"] > dist_scroll["cw"], (
            f"Distribution tabs did not scroll inside container at 320px: {dist_scroll}"
        )

        # Inference CI mode at 320px & 390px
        page.set_viewport_size({"width": 1440, "height": 900})
        pick_lab(page, "Khoảng tin cậy|Suy luận")
        audit_workbench_tabs(page, "mat1052-inference")
        inf_measurements: dict[int, list[dict[str, Any]]] = {}
        for vw, vh in ((320, 568), (390, 844)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(150)
            assert_no_horizontal_overflow(page, f"mat1052-inference-{vw}")
            m = measure_number_fields(page)
            inf_measurements[vw] = m
            for item in m:
                assert item["contentWidth"] >= max(item["textWidth"] + 8, 60), (
                    f"Inference NumberField clipped at {vw}px: {item}"
                )

        summary["mat1052TabsAndFields"] = {
            "descriptiveTabCount": len(desc_tabs),
            "distributionFields320": dist_measurements[320],
            "distributionFields390": dist_measurements[390],
            "inferenceFields320": inf_measurements[320],
            "inferenceFields390": inf_measurements[390],
        }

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

        # 4. Static Exam Arena (IS2099): Keyboard Enter->ArrowDown->Enter -> Escape / Hủy / Confirm focus return (desktop & 320px + reduced motion) + EPN1096 written-only
        pick_course(page, "Cơ sở dữ liệu")
        page.get_by_role("tab", name=re.compile("^Luyện đề$", re.I)).click()
        page.wait_for_timeout(350)

        page.get_by_role("button", name=re.compile("Bắt đầu bấm giờ", re.I)).click()
        page.wait_for_timeout(1100)
        first_radio = page.locator('#lq-scene-panel-exams [role="radiogroup"]').first.get_by_role("radio").first
        first_radio.click()
        draft_area = page.get_by_placeholder(re.compile("Nháp lời giải hoặc ghi chú", re.I)).first
        draft_area.fill("Nháp kiểm thử Hủy đổi đề")

        paper_select = page.get_by_role("combobox", name=re.compile("Chọn đề thi", re.I))
        # Exact keyboard sequence: focus Select -> Enter -> ArrowDown -> Enter -> Escape -> focus MUST be Select (not BODY!)
        paper_select.focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(160)
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(80)
        page.keyboard.press("Enter")

        adlg = page.get_by_role("alertdialog")
        adlg.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        adlg.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(240)

        focus_after_esc = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
        assert focus_after_esc == "static-paper-select", (
            f"Focus fell back after Escape on paper switch dialog: {focus_after_esc}"
        )
        assert "ĐỀ MẪU 01" in (paper_select.text_content() or ""), "Paper switched despite Escape"
        assert draft_area.input_value() == "Nháp kiểm thử Hủy đổi đề", "Draft lost on Escape"
        assert first_radio.get_attribute("aria-checked") == "true", "MCQ selection lost on Escape"
        timer_before = page.get_by_test_id("static-exam-timer").text_content()
        page.wait_for_timeout(1100)
        timer_after = page.get_by_test_id("static-exam-timer").text_content()
        assert timer_before != timer_after, f"Timer stopped running after Escape: {timer_before} -> {timer_after}"

        # Pause timer -> keyboard switch -> Hủy preserves paused time & returns focus
        page.get_by_role("button", name=re.compile("Tạm dừng đồng hồ", re.I)).click()
        paused_time = page.get_by_test_id("static-exam-timer").text_content()
        paper_select.focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(160)
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(80)
        page.keyboard.press("Enter")
        adlg_cancel = page.get_by_role("alertdialog")
        adlg_cancel.wait_for(state="visible", timeout=3000)
        adlg_cancel.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        adlg_cancel.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(240)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "static-paper-select"
        assert page.get_by_test_id("static-exam-timer").text_content() == paused_time

        # Confirm switch to ĐỀ MẪU 02 -> focus returns to Select, duration 60:00, draft cleared
        paper_select.focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(160)
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(80)
        page.keyboard.press("Enter")
        adlg2 = page.get_by_role("alertdialog")
        adlg2.wait_for(state="visible", timeout=3000)
        adlg2.get_by_role("button", name=re.compile("Xác nhận đổi đề", re.I)).click()
        adlg2.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(240)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "static-paper-select"
        assert "ĐỀ MẪU 02" in (paper_select.text_content() or ""), "Paper did not switch on Confirm"
        assert page.get_by_test_id("static-exam-timer").text_content() == "60:00"

        # 320px + reduced motion + draft-only static exam Escape focus check
        cdp = context.new_cdp_session(page)
        cdp.send("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]})
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(150)
        page.get_by_placeholder(re.compile("Nháp lời giải hoặc ghi chú", re.I)).first.fill("Nháp 320px")
        paper_select.focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(100)
        page.keyboard.press("ArrowUp")
        page.wait_for_timeout(60)
        page.keyboard.press("Enter")
        adlg_rm = page.get_by_role("alertdialog")
        adlg_rm.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        adlg_rm.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(120)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "static-paper-select", (
            "320px reduced-motion Escape focus did not return to Select trigger"
        )
        cdp.send("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "no-preference"}]})
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(120)

        # Also check EPN1096 100% written exam saves cleanly
        pick_course(page, "EPN1096")
        page.get_by_role("button", name=re.compile("Tự chấm \\+", re.I)).first.click()
        page.get_by_role("button", name=re.compile("Nộp bài & Lưu kết quả", re.I)).click()
        page.wait_for_timeout(200)

        # 5. PHI1002 Path A: Submitted-ungraded + Graded-unsaved discard guards + Offline -> Self-grade -> Save once
        pick_course(page, "CNXHKH")
        page.get_by_text(re.compile("Luyện đề có gợi ý", re.I)).first.click()
        page.get_by_role("button", name=re.compile("Bắt đầu làm đề", re.I)).click()
        page.wait_for_timeout(200)

        editors = page.locator('[aria-label^="Bài làm Câu "]')
        assert editors.count() == 2, f"Expected 2 TipTap editors, got {editors.count()}"
        editors.nth(0).click()
        page.keyboard.type("Bài viết tự luận 1 offline.")
        editors.nth(1).click()
        page.keyboard.type("Bài viết tự luận 2 offline.")

        # Writing phase: AlertDialog Cancel on Bốc đề mới preserves draft
        page.get_by_role("button", name=re.compile("Bốc đề mới", re.I)).click()
        redraw_dlg = page.get_by_role("alertdialog")
        redraw_dlg.wait_for(state="visible", timeout=3000)
        redraw_dlg.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        redraw_dlg.wait_for(state="detached", timeout=3000)
        assert "Bài viết tự luận 1 offline." in (editors.nth(0).text_content() or "")

        # Submit -> Submitted-ungraded phase: BOTH Bốc đề mới & Bắt đầu lượt mới must confirm!
        page.get_by_role("button", name=re.compile("^Nộp bài$", re.I)).click()
        page.wait_for_timeout(150)
        attempt_id_1 = page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id")
        pair_before = page.get_by_test_id("exam-question-heading").all_text_contents()

        # Bốc đề mới -> Escape preserves attemptId, pair, drafts & restores focus
        redraw_btn = page.get_by_role("button", name=re.compile("Bốc đề mới", re.I))
        redraw_btn.focus()
        redraw_btn.click()
        dlg_sub_redraw = page.get_by_role("alertdialog")
        dlg_sub_redraw.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        dlg_sub_redraw.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(200)
        assert page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id") == attempt_id_1
        assert page.get_by_test_id("exam-question-heading").all_text_contents() == pair_before
        assert "Bài viết tự luận 1 offline." in (editors.nth(0).text_content() or "")
        assert "Bốc đề mới" in (page.evaluate("() => document.activeElement?.textContent") or "")

        # Bắt đầu lượt mới -> Hủy preserves attemptId, pair, drafts & restores focus
        new_btn = page.get_by_role("button", name=re.compile("Bắt đầu lượt mới", re.I))
        new_btn.focus()
        new_btn.click()
        dlg_sub_new = page.get_by_role("alertdialog")
        dlg_sub_new.wait_for(state="visible", timeout=3000)
        dlg_sub_new.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        dlg_sub_new.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(200)
        assert page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id") == attempt_id_1
        assert "Bắt đầu lượt mới" in (page.evaluate("() => document.activeElement?.textContent") or "")

        # Offline route -> Grade all -> Thử lại -> Self-grade both cards (Graded, unsaved)
        page.route("**/api/grade-essay", lambda route: route.abort("failed"))
        page.get_by_role("button", name=re.compile("Chấm toàn bài bằng Groq", re.I)).click()
        page.get_by_role("button", name=re.compile("Thử lại", re.I)).first.wait_for(state="visible", timeout=5000)

        cards = page.get_by_test_id("exam-question-card")
        for i in range(cards.count()):
            card = cards.nth(i)
            card.get_by_role("button", name=re.compile("^Đạt đủ", re.I)).first.click()
            card.get_by_role("button", name=re.compile("Xác nhận điểm tự chấm", re.I)).click()

        # Graded, unsaved -> Bốc đề mới -> Hủy -> reload -> draft & grade remain in storage!
        redraw_btn.click()
        dlg_graded = page.get_by_role("alertdialog")
        dlg_graded.wait_for(state="visible", timeout=3000)
        dlg_graded.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        dlg_graded.wait_for(state="detached", timeout=3000)

        page.reload(wait_until="networkidle")
        page.wait_for_timeout(280)
        assert page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id") == attempt_id_1
        assert "Bài viết tự luận 1 offline." in (page.locator('[aria-label^="Bài làm Câu "]').nth(0).text_content() or "")

        save_btn = page.get_by_role("button", name=re.compile("^Lưu kết quả$", re.I))
        save_btn.wait_for(state="visible", timeout=3000)
        save_btn.click()
        page.wait_for_timeout(200)

        # Reload -> 2 attempts total (EPN1096 + PHI1002 Path A)
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(280)
        hub_after_path_a = json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))
        phi_attempts_a = [a for a in hub_after_path_a.get("examAttempts", []) if a.get("courseId") == "cnxhkh"]
        assert len(phi_attempts_a) == 1, f"Expected 1 PHI1002 attempt after Path A, got {phi_attempts_a}"

        # After saved, Bắt đầu lượt mới starts immediately WITHOUT dialog while keeping saved Dashboard record
        page.get_by_role("button", name=re.compile("Bắt đầu lượt mới", re.I)).click()
        page.wait_for_timeout(200)
        assert page.get_by_role("alertdialog").count() == 0, "Saved attempt unexpectedly showed discard dialog"
        attempt_id_2 = page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id")
        assert attempt_id_2 and attempt_id_2 != attempt_id_1
        assert page.locator('[aria-label^="Bài làm Câu "]').count() == 2

        # 6. PHI1002 Path B: Pending Groq cancel/confirm isolation + Offline -> Retry Groq succeeds via mock
        page.unroute("**/api/grade-essay")
        pending_routes: list[tuple[Any, dict[str, Any]]] = []
        delayed_requests: list[dict[str, Any]] = []

        def handle_delayed_groq(route: Any) -> None:
            body = json.loads(route.request.post_data or "{}")
            delayed_requests.append(body)
            pending_routes.append((route, body))

        page.route("**/api/grade-essay", handle_delayed_groq)
        editors2 = page.locator('[aria-label^="Bài làm Câu "]')
        editors2.nth(0).click()
        page.keyboard.type("Bài làm pending cancel confirm câu 1.")
        editors2.nth(1).click()
        page.keyboard.type("Bài làm pending cancel confirm câu 2.")
        page.get_by_role("button", name=re.compile("^Nộp bài$", re.I)).click()
        page.wait_for_timeout(150)

        attempt_pending_id = page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id")
        page.get_by_role("button", name=re.compile("Chấm toàn bài bằng Groq", re.I)).click()
        page.wait_for_timeout(180)
        assert len(pending_routes) == 1, f"Expected 1 in-flight Groq request, got {len(pending_routes)}"

        # Open discard dialog while Groq is pending -> Hủy keeps old attempt so it receives the response
        page.get_by_role("button", name=re.compile("Bắt đầu lượt mới", re.I)).click()
        dlg_p1 = page.get_by_role("alertdialog")
        dlg_p1.wait_for(state="visible", timeout=3000)
        dlg_p1.get_by_role("button", name=re.compile("^Hủy$", re.I)).click()
        dlg_p1.wait_for(state="detached", timeout=3000)
        assert page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id") == attempt_pending_id

        r1, b1 = pending_routes.pop(0)
        r1.fulfill(
            status=200,
            content_type="application/json",
            body=json.dumps(
                {
                    "ok": True,
                    "grade": {
                        "questionId": b1["questionId"],
                        "rubricVersion": b1["rubricVersion"],
                        "source": "groq",
                        "totalUnits": 1000,
                        "criteria": [],
                    },
                }
            ),
        )
        page.wait_for_timeout(220)
        assert page.get_by_text(re.compile(r"Nguồn: Groq", re.I)).first.is_visible(), "Canceled discard did not keep old attempt to receive Q1 Groq result"
        assert len(pending_routes) == 1, f"Expected Q2 in-flight request, got {len(pending_routes)}"

        # Now while Q2 is pending -> Bắt đầu lượt mới -> Xác nhận -> late Q2 response must NOT write into new attempt
        page.get_by_role("button", name=re.compile("Bắt đầu lượt mới", re.I)).click()
        dlg_p2 = page.get_by_role("alertdialog")
        dlg_p2.wait_for(state="visible", timeout=3000)
        dlg_p2.get_by_role("button", name=re.compile("^Xác nhận$", re.I)).click()
        dlg_p2.wait_for(state="detached", timeout=3000)
        attempt_after_discard_id = page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id")
        assert attempt_after_discard_id and attempt_after_discard_id != attempt_pending_id

        if pending_routes:
            r2, b2 = pending_routes.pop(0)
            try:
                r2.fulfill(
                    status=200,
                    content_type="application/json",
                    body=json.dumps(
                        {
                            "ok": True,
                            "grade": {
                                "questionId": b2["questionId"],
                                "rubricVersion": b2["rubricVersion"],
                                "source": "groq",
                                "totalUnits": 1000,
                                "criteria": [],
                            },
                        }
                    ),
                )
            except Exception:
                pass
        page.wait_for_timeout(180)
        assert page.get_by_test_id("essay-exam-arena").get_attribute("data-attempt-id") == attempt_after_discard_id
        assert (page.locator('[aria-label^="Bài làm Câu "]').nth(0).text_content() or "").strip() == ""

        # Path B retry flow on the fresh attempt
        page.unroute("**/api/grade-essay")
        groq_requests: list[dict[str, Any]] = []
        fail_first = {"active": True}

        def handle_groq(route: Any) -> None:
            body = json.loads(route.request.post_data or "{}")
            groq_requests.append(body)
            if fail_first["active"]:
                route.abort("failed")
                return
            qid = body.get("questionId", "cnxhkh-q01")
            rv = body.get("rubricVersion", "1.0.0")
            route.fulfill(
                status=200,
                content_type="application/json",
                body=json.dumps(
                    {
                        "ok": True,
                        "grade": {
                            "questionId": qid,
                            "rubricVersion": rv,
                            "source": "groq",
                            "totalUnits": 1000,
                            "criteria": [],
                        },
                    }
                ),
            )

        page.route("**/api/grade-essay", handle_groq)
        editors3 = page.locator('[aria-label^="Bài làm Câu "]')
        editors3.nth(0).click()
        page.keyboard.type("Bài làm retry Groq câu 1.")
        editors3.nth(1).click()
        page.keyboard.type("Bài làm retry Groq câu 2.")
        page.get_by_role("button", name=re.compile("^Nộp bài$", re.I)).click()
        page.wait_for_timeout(150)

        # First call fails offline -> Thử lại appears
        page.get_by_role("button", name=re.compile("Chấm toàn bài bằng Groq", re.I)).click()
        retry_btns = page.get_by_role("button", name=re.compile("Thử lại", re.I))
        retry_btns.first.wait_for(state="visible", timeout=5000)

        # Reconnect mock -> click Thử lại on both cards -> succeeds & saves second PHI1002 attempt
        fail_first["active"] = False
        while page.get_by_role("button", name=re.compile("Thử lại", re.I)).count() > 0:
            page.get_by_role("button", name=re.compile("Thử lại", re.I)).first.click()
            page.wait_for_timeout(250)

        page.get_by_text(re.compile(r"Tổng điểm luyện tập: 10\.00/10")).wait_for(state="visible", timeout=4000)
        page.get_by_role("button", name=re.compile("^Lưu kết quả$", re.I)).click()
        page.wait_for_timeout(220)

        hub_after_path_b = json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))
        phi_attempts_b = [a for a in hub_after_path_b.get("examAttempts", []) if a.get("courseId") == "cnxhkh"]
        assert len(phi_attempts_b) == 2, f"Expected 2 PHI1002 attempts after Path B, got {phi_attempts_b}"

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

        summary["phiGroqMock"] = {
            "pendingRequests": len(delayed_requests),
            "retryRequestCount": len(groq_requests),
            "questionIds": [r.get("questionId") for r in groq_requests],
            "answersSent": [r.get("answer") for r in groq_requests],
            "savedPhiAttempts": len(phi_attempts_b),
            "totalSavedAttempts": len(hub_after_path_b.get("examAttempts", [])),
        }

        assert not console_errors, f"Console errors during Task 5 smoke: {console_errors}"
        browser.close()
    print(json.dumps(summary, indent=2, ensure_ascii=False))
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
        import traceback
        traceback.print_exc()
        print(f"TASK5_SMOKE_FAIL: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

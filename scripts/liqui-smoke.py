"""STUDYHUB Liqui + GlinUI Playwright smoke & performance verification suite."""

from __future__ import annotations

import argparse
import gzip
import json
import statistics
import sys
import time
from pathlib import Path
from typing import Any
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright


def launch_chromium(p: Any) -> Any:
    for kwargs in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    return p.chromium.launch()


def measure_frame_times_ms(page: Any, action_fn: Any, sample_ms: int = 450) -> list[float]:
    page.evaluate(
        """(ms) => {
            window.__lqFrames = [];
            window.__lqMeasuring = true;
            let last = performance.now();
            const endAt = last + ms;
            function step(now) {
                window.__lqFrames.push(now - last);
                last = now;
                if (now < endAt && window.__lqMeasuring) {
                    requestAnimationFrame(step);
                }
            }
            requestAnimationFrame(step);
        }""",
        sample_ms,
    )
    action_fn()
    page.wait_for_timeout(sample_ms + 30)
    page.evaluate("() => { window.__lqMeasuring = false; }")
    frames = page.evaluate("() => window.__lqFrames || []")
    return [float(f) for f in frames if isinstance(f, (int, float)) and f > 0]


def sample_style_trajectory(page: Any, selector: str, duration_ms: int = 320, interval_ms: int = 16) -> list[dict[str, Any]]:
    samples: list[dict[str, Any]] = []
    deadline = time.perf_counter() + duration_ms / 1000.0
    while time.perf_counter() < deadline:
        snap = page.evaluate(
            """(sel) => {
                const el = document.querySelector(sel);
                if (!el || el.closest('[hidden]') || !el.isConnected) return { present: false };
                const cs = getComputedStyle(el);
                const parentCs = el.parentElement ? getComputedStyle(el.parentElement) : null;
                if (cs.display === 'none' || (parentCs && parentCs.display === 'none')) {
                    return { present: false };
                }
                const rect = el.getBoundingClientRect();
                if (rect.width === 0 && rect.height === 0) return { present: false };
                return {
                    present: true,
                    opacity: parseFloat(cs.opacity),
                    transform: cs.transform,
                    scale: cs.scale,
                    transitionProperty: cs.transitionProperty,
                    x: rect.x,
                    y: rect.y,
                    width: rect.width,
                    height: rect.height,
                };
            }""",
            selector,
        )
        samples.append(snap)
        page.wait_for_timeout(interval_ms)
    return samples


def check_baseline_benchmark(base_url: str, dist_dir: Path) -> dict[str, Any]:
    with sync_playwright() as p:
        browser = launch_chromium(p)
        browser_version = browser.version
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        js_urls: set[str] = set()

        def on_response(resp: Any) -> None:
            url = resp.url
            if url.endswith(".js") and resp.status == 200:
                js_urls.add(url)

        page.on("response", on_response)
        page.goto(base_url, wait_until="networkidle")

        # Enter Dashboard via Home CTA or Alt+2
        page.keyboard.press("Alt+2")
        page.wait_for_timeout(450)
        page.wait_for_load_state("networkidle")

        # Measure real gzipped bytes of JS files fetched before/at Dashboard open
        total_gzip_bytes = 0
        loaded_files: list[dict[str, Any]] = []
        assets_dir = dist_dir / "assets"
        for url in sorted(js_urls):
            name = url.split("/")[-1].split("?")[0]
            file_path = assets_dir / name
            if file_path.exists():
                gz_len = len(gzip.compress(file_path.read_bytes(), compresslevel=9))
                total_gzip_bytes += gz_len
                loaded_files.append({"file": name, "gzipBytes": gz_len})

        # Measure 3x CPU 4x throttled Dashboard scroll + click benchmark
        p95_runs: list[float] = []
        cdp = context.new_cdp_session(page)
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})

        for _ in range(3):
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(80)

            def run_scenario() -> None:
                page.mouse.wheel(0, 420)
                page.wait_for_timeout(120)
                page.mouse.wheel(0, -420)

            frames = measure_frame_times_ms(page, run_scenario, sample_ms=500)
            if frames:
                sorted_f = sorted(frames)
                idx = min(len(sorted_f) - 1, max(0, int(0.95 * (len(sorted_f) - 1))))
                p95_runs.append(round(sorted_f[idx], 2))

        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 1})
        browser.close()

    return {
        "browserVersion": browser_version,
        "dashboardJsGzipBytes": total_gzip_bytes,
        "dashboardJsGzipKiB": round(total_gzip_bytes / 1024.0, 2),
        "loadedJs": loaded_files,
        "cpu4xP95FrameMsRuns": p95_runs,
        "cpu4xP95MedianMs": round(statistics.median(p95_runs), 2) if p95_runs else None,
    }


def stock_select_animates_open_and_close(page: Any) -> None:
    trigger = page.get_by_test_id("fixture-select-trigger")
    trigger.wait_for(state="visible", timeout=4000)
    trigger.focus()
    trigger.click()

    popup_selector = '[data-testid="fixture-select-popup"] > div'
    samples_open = sample_style_trajectory(page, popup_selector, duration_ms=260, interval_ms=14)
    present_open = [s for s in samples_open if s.get("present")]
    assert len(present_open) >= 2, f"Select popup never appeared or stayed open: {samples_open}"

    trans_prop = present_open[-1].get("transitionProperty", "")
    assert "opacity" in trans_prop and "scale" in trans_prop, (
        f"Select popup missing scale + opacity transitionProperty: {trans_prop}"
    )

    opacities = [round(s["opacity"], 3) for s in present_open if s.get("opacity") is not None]
    scales = {s.get("scale") for s in present_open}
    assert (any(o < 0.99 for o in opacities) and len(set(opacities)) >= 2) or len(scales) >= 2, (
        f"Select opened instantaneously without intermediate transition frames: opacities={opacities}, scales={scales}"
    )

    page.keyboard.press("Escape")
    samples_close = sample_style_trajectory(page, popup_selector, duration_ms=280, interval_ms=14)
    present_close = [s for s in samples_close if s.get("present")]
    assert len(present_close) >= 2, (
        f"Select popup vanished immediately on Escape without exit transition: {samples_close}"
    )
    assert any(not s.get("present") for s in samples_close), "Select popup did not finish closing"

    focused_id = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
    assert focused_id == "fixture-select-trigger", f"Focus did not return to Select trigger after Escape (got {focused_id})"


def stock_tab_indicator_moves(page: Any) -> None:
    tab1 = page.get_by_test_id("fixture-tab-1")
    tab3 = page.get_by_test_id("fixture-tab-3")
    tab1.wait_for(state="visible", timeout=4000)

    tab1.click()
    page.wait_for_timeout(260)
    before = page.evaluate(
        """() => {
            const el = document.querySelector('[data-testid="fixture-tabs-indicator"]');
            if (!el) return null;
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return { x: r.x, transform: cs.transform };
        }"""
    )
    assert before is not None, "Missing [data-testid='fixture-tabs-indicator']"

    tab3.click()
    samples = sample_style_trajectory(page, '[data-testid="fixture-tabs-indicator"]', duration_ms=340, interval_ms=14)
    xs = [round(s["x"], 1) for s in samples if s.get("present") and s.get("x") is not None]
    distinct_xs = sorted(set(xs))
    assert len(distinct_xs) >= 3, f"Tab indicator teleported instead of sliding through intermediate frames: xs={xs}"


def drawer_animates_and_returns_focus(page: Any) -> None:
    trigger = page.get_by_test_id("fixture-drawer-trigger")
    trigger.wait_for(state="visible", timeout=4000)
    trigger.focus()
    trigger.click()

    samples_open = sample_style_trajectory(page, '[data-testid="fixture-drawer-popup"]', duration_ms=320, interval_ms=16)
    present_open = [s for s in samples_open if s.get("present")]
    assert len(present_open) >= 2, f"Drawer failed to open smoothly: {samples_open}"
    xs_open = [round(s["x"], 1) for s in present_open if s.get("x") is not None]
    assert len(set(xs_open)) >= 2 or len({round(s["opacity"], 2) for s in present_open}) >= 2, (
        f"Drawer opened without intermediate animation frames: {present_open}"
    )

    page.wait_for_timeout(300)
    page.keyboard.press("Escape")
    samples_close = sample_style_trajectory(page, '[data-testid="fixture-drawer-popup"]', duration_ms=650, interval_ms=16)
    present_close = [s for s in samples_close if s.get("present")]
    assert len(present_close) >= 2, f"Drawer vanished instantly without exit transition: {samples_close}"
    assert any(not s.get("present") for s in samples_close), "Drawer did not unmount/close cleanly"

    focused_id = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
    assert focused_id == "fixture-drawer-trigger", f"Drawer did not restore focus to trigger (got {focused_id})"


def decor_keeps_content_and_focus_available(page: Any) -> None:
    aurora = page.get_by_test_id("fixture-glin-aurora")
    dot = page.get_by_test_id("fixture-glin-dot")
    cta = page.get_by_test_id("fixture-primary-cta")
    blur_formula = page.get_by_test_id("fixture-glin-blurfade")

    aurora.wait_for(state="attached", timeout=4000)
    dot.wait_for(state="attached", timeout=4000)
    cta.wait_for(state="visible", timeout=4000)
    blur_formula.wait_for(state="visible", timeout=4000)

    assert aurora.get_attribute("aria-hidden") == "true"
    assert aurora.evaluate("el => getComputedStyle(el).pointerEvents") == "none"
    assert dot.evaluate("el => getComputedStyle(el).pointerEvents") == "none"

    cta.click()
    assert page.evaluate("() => document.querySelector('[data-testid=\"fixture-cta-count\"]')?.textContent") == "1"


def preferences_disable_decorative_effects(context: Any, fixture_url: str) -> None:
    page = context.new_page()
    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(fixture_url, wait_until="networkidle")

    # Under reduced motion: Aurora blobs must have animationName == 'none' and BlurFade must already be opacity 1
    aurora_anim = page.evaluate(
        """() => {
            const blob = document.querySelector('[data-testid="fixture-glin-aurora"] [data-aurora-blob]');
            return blob ? getComputedStyle(blob).animationName : 'missing';
        }"""
    )
    assert aurora_anim == "none", f"Aurora animation stayed active under reduced motion: {aurora_anim}"

    blur_opacity = page.evaluate(
        """() => {
            const el = document.querySelector('[data-testid="fixture-glin-blurfade"]');
            return el ? parseFloat(getComputedStyle(el).opacity) : 0;
        }"""
    )
    assert blur_opacity >= 0.99, f"BlurFade not immediately visible under reduced motion: opacity={blur_opacity}"

    # Under mobile < 768px (default motion): Aurora must remain static
    page.emulate_media(reduced_motion="no-preference")
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(120)
    mobile_anim = page.evaluate(
        """() => {
            const blob = document.querySelector('[data-testid="fixture-glin-aurora"] [data-aurora-blob]');
            return blob ? getComputedStyle(blob).animationName : 'missing';
        }"""
    )
    assert mobile_anim == "none", f"Aurora animation stayed active on 390px mobile: {mobile_anim}"

    # Under reduced transparency toggle/class: Liqui panel drops blur / uses opaque fallback
    page.evaluate("() => document.documentElement.classList.add('reduce-transparency')")
    backdrop = page.evaluate(
        """() => {
            const trigger = document.querySelector('[data-testid="fixture-select-trigger"]');
            const layer = trigger?.querySelector('.liqui-glass__backdrop') || trigger;
            return layer ? getComputedStyle(layer).backdropFilter : '';
        }"""
    )
    assert backdrop == "none" or backdrop == "", f"Backdrop blur not disabled under reduced transparency: {backdrop}"
    page.close()


def run_fixtures_smoke(url: str) -> None:
    fixture_url = urljoin(url.rstrip("/") + "/", "?liqui-fixtures=1")
    with sync_playwright() as p:
        browser = launch_chromium(p)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        console_errors: list[str] = []
        page.on("pageerror", lambda err: console_errors.append(str(err)))
        page.on(
            "console",
            lambda msg: console_errors.append(f"{msg.text} ({msg.location})")
            if msg.type == "error" and "favicon.ico" not in str(msg.location)
            else None,
        )

        page.goto(fixture_url, wait_until="networkidle")
        assert page.locator('[data-testid="liqui-fixtures-root"]').count() == 1, (
            f"Liqui fixture root [data-testid='liqui-fixtures-root'] not found at {fixture_url}"
        )

        stock_select_animates_open_and_close(page)
        stock_tab_indicator_moves(page)
        drawer_animates_and_returns_focus(page)
        decor_keeps_content_and_focus_available(page)
        preferences_disable_decorative_effects(context, fixture_url)

        assert not console_errors, f"Console errors during fixture smoke: {console_errors}"
        browser.close()
    print("FIXTURES_SMOKE_PASS")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5198")
    parser.add_argument("--mode", choices=["baseline", "fixtures"], default="fixtures")
    parser.add_argument("--dist", default="dist")
    args = parser.parse_args()

    try:
        if args.mode == "baseline":
            res = check_baseline_benchmark(args.url, Path(args.dist))
            print(json.dumps(res, indent=2))
            return 0
        run_fixtures_smoke(args.url)
        return 0
    except Exception as exc:
        print(f"SMOKE_FAIL: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

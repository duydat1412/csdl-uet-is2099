"""STUDYHUB Liqui + GlinUI Playwright smoke, contrast, reduced-prefs & production gate."""

from __future__ import annotations

import argparse
import gzip
import json
import math
import re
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


def parse_rgba(color_str: str) -> tuple[int, int, int, float]:
    m = re.match(r"rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)", color_str.strip())
    if not m:
        raise ValueError(f"Unrecognized CSS color: {color_str}")
    r = int(round(float(m.group(1))))
    g = int(round(float(m.group(2))))
    b = int(round(float(m.group(3))))
    a = float(m.group(4)) if m.group(4) is not None else 1.0
    return (r, g, b, a)


def rel_luminance(rgb: tuple[int, int, int]) -> float:
    def lin(c: int) -> float:
        s = c / 255.0
        return s / 12.92 if s <= 0.03928 else math.pow((s + 0.055) / 1.055, 2.4)

    r, g, b = rgb
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def contrast_ratio(fg: tuple[int, int, int, float], bg: tuple[int, int, int, float]) -> float:
    l1 = rel_luminance((fg[0], fg[1], fg[2]))
    l2 = rel_luminance((bg[0], bg[1], bg[2]))
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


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


def snapshot_element(page: Any, selector: str) -> dict[str, Any]:
    return page.evaluate(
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
                transitionDuration: cs.transitionDuration,
                x: rect.x,
                y: rect.y,
                width: rect.width,
                height: rect.height,
            };
        }""",
        selector,
    )


def sample_style_trajectory(page: Any, selector: str, duration_ms: int = 320, interval_ms: int = 12) -> list[dict[str, Any]]:
    samples: list[dict[str, Any]] = []
    deadline = time.perf_counter() + duration_ms / 1000.0
    while time.perf_counter() < deadline:
        samples.append(snapshot_element(page, selector))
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

        page.keyboard.press("Alt+2")
        page.wait_for_timeout(450)
        page.wait_for_load_state("networkidle")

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


def _has_changing_close_trajectory(baseline: dict[str, Any], samples_close: list[dict[str, Any]]) -> bool:
    present = [s for s in samples_close if s.get("present")]
    if not present:
        return False
    base_op = round(float(baseline.get("opacity", 1.0)), 3)
    base_scale = baseline.get("scale")
    base_x = round(float(baseline.get("x", 0.0)), 1)

    ops = [round(float(s["opacity"]), 3) for s in present if s.get("opacity") is not None]
    scales = [s.get("scale") for s in present]
    xs = [round(float(s["x"]), 1) for s in present if s.get("x") is not None]

    op_mid = any(0.01 < o < base_op - 0.02 for o in ops)
    scale_shift = any(sc != base_scale for sc in scales)
    x_shift = any(abs(x - base_x) >= 2.0 for x in xs)
    return op_mid or scale_shift or x_shift


def stock_select_animates_open_and_close(page: Any) -> None:
    trigger = page.get_by_test_id("fixture-select-trigger")
    trigger.wait_for(state="visible", timeout=4000)
    trigger.focus()

    popup_selector = '[data-testid="fixture-select-popup"] > div'
    pre_open = snapshot_element(page, popup_selector)
    assert not pre_open.get("present"), f"Select popup unexpectedly open before click: {pre_open}"

    trigger.click()
    samples_open = sample_style_trajectory(page, popup_selector, duration_ms=260, interval_ms=12)
    present_open = [s for s in samples_open if s.get("present")]
    assert len(present_open) >= 2, f"Select popup never appeared or stayed open: {samples_open}"

    trans_prop = present_open[-1].get("transitionProperty", "")
    assert "opacity" in trans_prop and "scale" in trans_prop, (
        f"Select popup missing scale + opacity transitionProperty: {trans_prop}"
    )

    opacities = [round(s["opacity"], 3) for s in present_open if s.get("opacity") is not None]
    scales = {s.get("scale") for s in present_open}
    assert (any(0.01 < o < 0.99 for o in opacities) and len(set(opacities)) >= 2) or len(scales) >= 2, (
        f"Select opened instantaneously without intermediate transition frames: opacities={opacities}, scales={scales}"
    )

    page.wait_for_timeout(120)
    pre_close = snapshot_element(page, popup_selector)
    assert pre_close.get("present") and pre_close.get("opacity", 0) >= 0.98, (
        f"Select popup did not settle to opaque open state before close check: {pre_close}"
    )

    page.keyboard.press("Escape")
    samples_close = sample_style_trajectory(page, popup_selector, duration_ms=280, interval_ms=10)
    assert _has_changing_close_trajectory(pre_close, samples_close), (
        f"Select close lacked intermediate changing values relative to baseline {pre_close}: {samples_close[:12]}"
    )
    assert any(not s.get("present") for s in samples_close), "Select popup did not finish closing"

    focused_id = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
    assert focused_id == "fixture-select-trigger", f"Focus did not return to Select trigger after Escape (got {focused_id})"


def stock_tab_indicator_moves(page: Any) -> None:
    tab1 = page.get_by_test_id("fixture-tab-1")
    tab3 = page.get_by_test_id("fixture-tab-3")
    tab1.wait_for(state="visible", timeout=4000)

    tab1.click()
    page.wait_for_timeout(280)
    before = snapshot_element(page, '[data-testid="fixture-tabs-indicator"]')
    assert before.get("present"), "Missing [data-testid='fixture-tabs-indicator']"

    tab3.click()
    samples = sample_style_trajectory(page, '[data-testid="fixture-tabs-indicator"]', duration_ms=340, interval_ms=12)
    xs = [round(s["x"], 1) for s in samples if s.get("present") and s.get("x") is not None]
    distinct_xs = sorted(set(xs))
    assert len(distinct_xs) >= 3, f"Tab indicator teleported instead of sliding through intermediate frames: xs={xs}"


def tabbar_lens_moves(page: Any) -> None:
    tb1 = page.get_by_test_id("fixture-tabbar-1")
    tb3 = page.get_by_test_id("fixture-tabbar-3")
    tb1.wait_for(state="visible", timeout=4000)

    tb1.click()
    page.wait_for_timeout(340)
    pill_selector = '[data-testid="fixture-tabbar"] [data-liqui-lens="pill"]'
    before = snapshot_element(page, pill_selector)
    assert before.get("present"), f"TabBar spring pill missing or hidden before click: {before}"

    tb3.click()
    samples = sample_style_trajectory(page, pill_selector, duration_ms=380, interval_ms=12)
    xs = [round(s["x"], 1) for s in samples if s.get("present") and s.get("x") is not None]
    distinct_xs = sorted(set(xs))
    assert len(distinct_xs) >= 3, f"TabBar spring pill teleported instead of sliding cleanly: xs={xs}"


def toolbar_roving_focus(page: Any) -> None:
    btn1 = page.get_by_test_id("fixture-toolbar-btn-1")
    btn1.wait_for(state="visible", timeout=4000)
    btn1.focus()
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-toolbar-btn-1"

    page.keyboard.press("ArrowRight")
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-toolbar-btn-2", (
        "Toolbar ArrowRight did not move focus to second button"
    )
    page.keyboard.press("ArrowLeft")
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-toolbar-btn-1", (
        "Toolbar ArrowLeft did not move focus back to first button"
    )


def drawer_animates_and_returns_focus(page: Any) -> None:
    trigger = page.get_by_test_id("fixture-drawer-trigger")
    trigger.wait_for(state="visible", timeout=4000)
    trigger.focus()

    drawer_selector = '[data-testid="fixture-drawer-popup"]'
    pre_open = snapshot_element(page, drawer_selector)
    assert not pre_open.get("present"), f"Drawer unexpectedly mounted before open: {pre_open}"

    trigger.click()
    samples_open = sample_style_trajectory(page, drawer_selector, duration_ms=420, interval_ms=14)
    present_open = [s for s in samples_open if s.get("present")]
    assert len(present_open) >= 2, f"Drawer failed to open smoothly: {samples_open}"
    xs_open = [round(s["x"], 1) for s in present_open if s.get("x") is not None]
    assert len(set(xs_open)) >= 3, f"Drawer opened without intermediate x frames: xs={xs_open}"

    page.wait_for_timeout(240)
    pre_close = snapshot_element(page, drawer_selector)
    assert pre_close.get("present"), f"Drawer did not settle open before Escape: {pre_close}"

    page.keyboard.press("Escape")
    samples_close = sample_style_trajectory(page, drawer_selector, duration_ms=650, interval_ms=14)
    assert _has_changing_close_trajectory(pre_close, samples_close), (
        f"Drawer close lacked intermediate changing position relative to baseline {pre_close}: {samples_close[:12]}"
    )
    assert any(not s.get("present") for s in samples_close), "Drawer did not unmount/close cleanly"

    focused_id = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
    assert focused_id == "fixture-drawer-trigger", f"Drawer did not restore focus to trigger (got {focused_id})"


def dialog_animates_and_returns_focus(page: Any) -> None:
    trigger = page.get_by_test_id("fixture-dialog-trigger")
    trigger.wait_for(state="visible", timeout=4000)
    trigger.focus()

    dialog_selector = '[data-testid="fixture-dialog-popup"]'
    pre_open = snapshot_element(page, dialog_selector)
    assert not pre_open.get("present"), f"Dialog unexpectedly open before click: {pre_open}"

    trigger.click()
    samples_open = sample_style_trajectory(page, dialog_selector, duration_ms=260, interval_ms=12)
    present_open = [s for s in samples_open if s.get("present")]
    assert len(present_open) >= 2, f"Dialog never opened cleanly: {samples_open}"
    trans_prop = present_open[-1].get("transitionProperty", "")
    assert "opacity" in trans_prop and "scale" in trans_prop, (
        f"Dialog missing scale + opacity transitionProperty: {trans_prop}"
    )

    page.wait_for_timeout(160)
    pre_close = snapshot_element(page, dialog_selector)
    assert pre_close.get("present") and pre_close.get("opacity", 0) >= 0.98, (
        f"Dialog did not settle open cleanly before Escape: {pre_close}"
    )

    page.keyboard.press("Escape")
    samples_close = sample_style_trajectory(page, dialog_selector, duration_ms=300, interval_ms=10)
    assert _has_changing_close_trajectory(pre_close, samples_close), (
        f"Dialog close lacked intermediate changing scale/opacity relative to {pre_close}: {samples_close[:12]}"
    )
    assert any(not s.get("present") for s in samples_close), "Dialog did not finish closing"

    focused_id = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
    assert focused_id == "fixture-dialog-trigger", f"Dialog did not restore focus to trigger (got {focused_id})"


def desktop_aurora_and_decor_check(page: Any) -> None:
    aurora = page.get_by_test_id("fixture-glin-aurora")
    dot = page.get_by_test_id("fixture-glin-dot")
    cta = page.get_by_test_id("fixture-primary-cta")
    blur_formula = page.get_by_test_id("fixture-glin-blurfade")

    aurora.wait_for(state="attached", timeout=4000)
    dot.wait_for(state="attached", timeout=4000)
    cta.wait_for(state="visible", timeout=4000)
    blur_formula.wait_for(state="visible", timeout=4000)

    desktop_anim = page.evaluate(
        """() => {
            const blob = document.querySelector('[data-testid="fixture-glin-aurora"] [data-aurora-blob]');
            if (!blob) return null;
            const cs = getComputedStyle(blob);
            return { name: cs.animationName, duration: cs.animationDuration };
        }"""
    )
    assert desktop_anim is not None and "aurora-shift" in desktop_anim["name"] and desktop_anim["duration"] != "0s", (
        f"Desktop Aurora is NOT animating: {desktop_anim}"
    )

    assert aurora.get_attribute("aria-hidden") == "true"
    assert aurora.evaluate("el => getComputedStyle(el).pointerEvents") == "none"
    assert dot.evaluate("el => getComputedStyle(el).pointerEvents") == "none"

    cta.click()
    assert page.evaluate("() => document.querySelector('[data-testid=\"fixture-cta-count\"]')?.textContent") == "1"


def contrast_checks(page: Any) -> dict[str, Any]:
    metrics: dict[str, Any] = {}
    for theme_name in ("light", "dark"):
        if theme_name == "dark":
            page.evaluate("() => { document.documentElement.classList.add('dark'); document.documentElement.setAttribute('data-theme', 'dark'); }")
        else:
            page.evaluate("() => { document.documentElement.classList.remove('dark'); document.documentElement.removeAttribute('data-theme'); }")
        page.wait_for_timeout(80)

        cta = page.get_by_test_id("fixture-primary-cta")
        colors_normal = cta.evaluate(
            "el => { const cs = getComputedStyle(el); return { fg: cs.color, bg: cs.backgroundColor }; }"
        )
        ratio_normal = contrast_ratio(parse_rgba(colors_normal["fg"]), parse_rgba(colors_normal["bg"]))
        assert ratio_normal >= 4.5, f"{theme_name} CTA normal contrast {ratio_normal:.2f} < 4.5 ({colors_normal})"

        cta.hover()
        page.wait_for_timeout(180)
        colors_hover = cta.evaluate(
            "el => { const cs = getComputedStyle(el); return { fg: cs.color, bg: cs.backgroundColor }; }"
        )
        ratio_hover = contrast_ratio(parse_rgba(colors_hover["fg"]), parse_rgba(colors_hover["bg"]))
        assert ratio_hover >= 4.5, f"{theme_name} CTA hover contrast {ratio_hover:.2f} < 4.5 ({colors_hover})"
        page.mouse.move(0, 0)

        trigger = page.get_by_test_id("fixture-select-trigger")
        trigger.click()
        page.wait_for_timeout(200)
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(60)
        opt_colors = page.evaluate(
            """() => {
                const el = document.querySelector('[data-testid="fixture-select-popup"] [role="option"][data-highlighted]')
                    || document.querySelector('[data-testid="fixture-select-popup"] [role="option"]');
                if (!el) return null;
                const cs = getComputedStyle(el);
                return { fg: cs.color, bg: cs.backgroundColor };
            }"""
        )
        assert opt_colors is not None, "Missing highlighted Select option"
        ratio_opt = contrast_ratio(parse_rgba(opt_colors["fg"]), parse_rgba(opt_colors["bg"]))
        assert ratio_opt >= 4.5, f"{theme_name} highlighted Select option contrast {ratio_opt:.2f} < 4.5 ({opt_colors})"
        page.keyboard.press("Escape")
        page.wait_for_timeout(220)

        metrics[theme_name] = {
            "ctaNormalRatio": round(ratio_normal, 2),
            "ctaHoverRatio": round(ratio_hover, 2),
            "selectHighlightedRatio": round(ratio_opt, 2),
        }

    page.evaluate("() => { document.documentElement.classList.remove('dark'); document.documentElement.removeAttribute('data-theme'); }")
    return metrics


def preferences_disable_decorative_effects(context: Any, fixture_url: str) -> dict[str, Any]:
    page = context.new_page()
    cdp = context.new_cdp_session(page)

    # 1. Real prefers-reduced-motion: reduce
    cdp.send(
        "Emulation.setEmulatedMedia",
        {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]},
    )
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(fixture_url, wait_until="networkidle")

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

    # Verify Select / Tabs / Drawer / Dialog computed transitionDuration is 0s (not 150ms / 220ms / 450ms)
    tabs_dur = page.evaluate(
        "() => getComputedStyle(document.querySelector('[data-testid=\"fixture-tabs-indicator\"]')).transitionDuration"
    )
    assert tabs_dur == "0s", f"Tabs indicator kept non-zero transitionDuration under reduced motion: {tabs_dur}"

    page.get_by_test_id("fixture-select-trigger").click()
    page.wait_for_timeout(50)
    sel_dur = page.evaluate(
        "() => getComputedStyle(document.querySelector('[data-testid=\"fixture-select-popup\"] > div')).transitionDuration"
    )
    assert sel_dur == "0s", f"Select popup kept non-zero transitionDuration under reduced motion: {sel_dur}"
    page.keyboard.press("Escape")
    page.wait_for_timeout(60)
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-select-trigger", (
        "Select Escape focus return failed under reduced motion"
    )

    page.get_by_test_id("fixture-drawer-trigger").click()
    page.wait_for_timeout(50)
    drawer_dur = page.evaluate(
        "() => getComputedStyle(document.querySelector('[data-testid=\"fixture-drawer-popup\"]')).transitionDuration"
    )
    assert drawer_dur == "0s", f"Drawer popup kept non-zero transitionDuration under reduced motion: {drawer_dur}"
    page.keyboard.press("Escape")
    page.wait_for_timeout(60)
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-drawer-trigger", (
        "Drawer Escape focus return failed under reduced motion"
    )

    page.get_by_test_id("fixture-dialog-trigger").click()
    page.wait_for_timeout(50)
    dialog_dur = page.evaluate(
        "() => getComputedStyle(document.querySelector('[data-testid=\"fixture-dialog-popup\"]')).transitionDuration"
    )
    assert dialog_dur == "0s", f"Dialog popup kept non-zero transitionDuration under reduced motion: {dialog_dur}"
    page.keyboard.press("Escape")
    page.wait_for_timeout(60)
    assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "fixture-dialog-trigger", (
        "Dialog Escape focus return failed under reduced motion"
    )

    # 2. Mobile < 768px (normal motion): Aurora stays static
    cdp.send(
        "Emulation.setEmulatedMedia",
        {"features": [{"name": "prefers-reduced-motion", "value": "no-preference"}]},
    )
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(120)
    mobile_anim = page.evaluate(
        """() => {
            const blob = document.querySelector('[data-testid="fixture-glin-aurora"] [data-aurora-blob]');
            return blob ? getComputedStyle(blob).animationName : 'missing';
        }"""
    )
    assert mobile_anim == "none", f"Aurora animation stayed active on 390px mobile: {mobile_anim}"

    # 3. Real OS/browser prefers-reduced-transparency: reduce via CDP
    page.set_viewport_size({"width": 1440, "height": 900})
    cdp.send(
        "Emulation.setEmulatedMedia",
        {"features": [{"name": "prefers-reduced-transparency", "value": "reduce"}]},
    )
    page.wait_for_timeout(120)

    # Open Select popup and confirm tint is genuinely opaque (opacity == 1) and backdrop blur disabled
    page.get_by_test_id("fixture-select-trigger").click()
    page.wait_for_timeout(120)
    rt_select = page.evaluate(
        """() => {
            const root = document.querySelector('[data-testid="fixture-select-popup"] .liqui-glass')
                || document.querySelector('[data-testid="fixture-select-popup"] > div');
            const tint = root?.querySelector('.liqui-glass__tint');
            const refract = root?.querySelector('.liqui-glass__refract');
            const rootCs = root ? getComputedStyle(root) : null;
            const tintCs = tint ? getComputedStyle(tint) : null;
            const refractCs = refract ? getComputedStyle(refract) : null;
            return {
                backdropFilter: rootCs ? rootCs.backdropFilter : '',
                rootBg: rootCs ? rootCs.backgroundColor : '',
                tintOpacity: tintCs ? parseFloat(tintCs.opacity) : 0,
                tintBg: tintCs ? tintCs.backgroundColor : '',
                refractDisplay: refractCs ? refractCs.display : 'none',
            };
        }"""
    )
    assert rt_select["backdropFilter"] in ("none", ""), f"Select backdropFilter active under reduced transparency: {rt_select}"
    assert rt_select["refractDisplay"] == "none", f"Select refract layer still displayed: {rt_select}"
    assert rt_select["tintOpacity"] == 1.0, f"Select tint opacity was not 1 under reduced transparency: {rt_select}"
    assert parse_rgba(rt_select["rootBg"])[3] == 1.0, f"Select root background remained translucent: {rt_select}"
    page.keyboard.press("Escape")
    page.wait_for_timeout(120)

    # Verify Switch, Slider, TabBar lenses also drop backdropFilter & remain opaque + operable
    lens_states = page.evaluate(
        """() => {
            const sw = document.querySelector('[data-testid="fixture-switch-root"] [data-liqui-lens="thumb"]');
            const sl = document.querySelector('[data-testid="fixture-slider-root"] [data-liqui-lens="thumb"]');
            const tb = document.querySelector('[data-testid="fixture-tabbar"] [data-liqui-lens="pill"]');
            const info = (el) => {
                if (!el) return null;
                const cs = getComputedStyle(el);
                return { backdrop: cs.backdropFilter, bg: cs.backgroundColor, opacity: parseFloat(cs.opacity) };
            };
            return { sw: info(sw), sl: info(sl), tb: info(tb) };
        }"""
    )
    for key in ("sw", "sl", "tb"):
        st = lens_states[key]
        assert st is not None, f"Missing reduced-transparency lens {key}"
        assert st["backdrop"] in ("none", ""), f"Lens {key} kept backdropFilter under reduced transparency: {st}"
    assert parse_rgba(lens_states["sw"]["bg"])[3] == 1.0, f"Switch thumb not opaque: {lens_states['sw']}"
    assert parse_rgba(lens_states["sl"]["bg"])[3] == 1.0, f"Slider thumb not opaque: {lens_states['sl']}"

    # Verify Switch keyboard Space still works under reduced transparency
    sw_root = page.get_by_test_id("fixture-switch-root")
    sw_root.focus()
    before_checked = sw_root.get_attribute("aria-checked")
    page.keyboard.press(" ")
    page.wait_for_timeout(80)
    assert sw_root.get_attribute("aria-checked") != before_checked, "Switch Space keyboard toggle failed under reduced transparency"

    page.close()
    return {
        "reducedMotionDurations": {
            "select": sel_dur,
            "tabs": tabs_dur,
            "drawer": drawer_dur,
            "dialog": dialog_dur,
            "aurora": aurora_anim,
        },
        "mobileAuroraAnim": mobile_anim,
        "reducedTransparencySelect": rt_select,
        "reducedTransparencyLenses": lens_states,
    }


def run_fixtures_smoke(url: str, repeat: int = 1) -> None:
    fixture_url = urljoin(url.rstrip("/") + "/", "?liqui-fixtures=1")
    last_summary: dict[str, Any] = {}
    with sync_playwright() as p:
        browser = launch_chromium(p)
        for run_idx in range(repeat):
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
            tabbar_lens_moves(page)
            toolbar_roving_focus(page)
            drawer_animates_and_returns_focus(page)
            dialog_animates_and_returns_focus(page)
            desktop_aurora_and_decor_check(page)
            contrast = contrast_checks(page)
            prefs = preferences_disable_decorative_effects(context, fixture_url)
            last_summary = {"run": run_idx + 1, "contrast": contrast, "preferences": prefs}

            assert not console_errors, f"Console errors during fixture smoke run {run_idx + 1}: {console_errors}"
            context.close()
        browser.close()
    print(json.dumps(last_summary, indent=2))
    print(f"FIXTURES_SMOKE_PASS (runs={repeat})")


def run_prod_check(url: str) -> None:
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
        assert page.locator('[data-testid="liqui-fixtures-root"]').count() == 0, (
            f"SECURITY/BUNDLE LEAK: ?liqui-fixtures=1 rendered fixture page in production preview at {fixture_url}"
        )
        # Real Home/App content must load instead
        has_app_content = page.locator("header, main, nav, h1").count() >= 1
        assert has_app_content, f"Production app did not render on {fixture_url}"
        assert not console_errors, f"Console errors on production preview: {console_errors}"
        browser.close()
    print("PROD_FIXTURE_GUARD_PASS")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5198")
    parser.add_argument("--mode", choices=["baseline", "fixtures", "prod-check"], default="fixtures")
    parser.add_argument("--dist", default="dist")
    parser.add_argument("--repeat", type=int, default=1)
    args = parser.parse_args()

    try:
        if args.mode == "baseline":
            res = check_baseline_benchmark(args.url, Path(args.dist))
            print(json.dumps(res, indent=2))
            return 0
        if args.mode == "prod-check":
            run_prod_check(args.url)
            return 0
        run_fixtures_smoke(args.url, repeat=args.repeat)
        return 0
    except Exception as exc:
        print(f"SMOKE_FAIL: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

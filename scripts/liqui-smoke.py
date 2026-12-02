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
    for kwargs in ({"channel": "chrome"}, {}, {"channel": "msedge"}):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    return p.chromium.launch()


def wait_for_brand_image(page: Any, expected_substr: str, timeout_ms: int = 5000) -> dict[str, Any]:
    """Wait until brand <img> loads and decodes with expected_substr in currentSrc; raise on missing/broken assets."""
    try:
        page.wait_for_function(
            """(expected) => {
                const img = document.querySelector('.lq-shell__brand-art img');
                return Boolean(img && img.complete && img.naturalWidth > 0 && img.currentSrc.includes(expected));
            }""",
            arg=expected_substr,
            timeout=timeout_ms,
        )
    except Exception:
        pass
    info = page.evaluate(
        """() => {
            const img = document.querySelector('.lq-shell__brand-art img');
            if (!img) return null;
            const r = img.getBoundingClientRect();
            return { currentSrc: img.currentSrc, complete: img.complete, nw: img.naturalWidth, nh: img.naturalHeight, w: r.width };
        }"""
    )
    assert info and info["complete"] and info["nw"] > 0 and expected_substr in info["currentSrc"], (
        f"Brand logo invalid or failed to load '{expected_substr}': {info}"
    )
    decode_ok = page.evaluate(
        """async () => {
            const img = document.querySelector('.lq-shell__brand-art img');
            if (!img) return false;
            try {
                await img.decode();
                return img.complete && img.naturalWidth > 0;
            } catch {
                return false;
            }
        }"""
    )
    assert decode_ok, f"Brand logo decode() failed for '{expected_substr}': {info}"
    return info


def assert_tab_panel_integrity(page: Any, label: str) -> None:
    """Verify every TabBar tab has exactly 1 matching aria-controls panel (no missing or duplicate IDs)."""
    audit = page.evaluate(
        """() => {
            const tabs = [...document.querySelectorAll('.lq-shell__nav [role="tab"]')];
            const missing = [];
            const duplicates = [];
            const hiddenMismatch = [];
            for (const tab of tabs) {
                const cid = tab.getAttribute('aria-controls');
                if (!cid) {
                    missing.push('(empty aria-controls)');
                    continue;
                }
                const matches = document.querySelectorAll('#' + CSS.escape(cid));
                if (matches.length === 0) {
                    missing.push(cid);
                } else if (matches.length > 1) {
                    duplicates.push({ id: cid, count: matches.length });
                } else {
                    const selected = tab.getAttribute('aria-selected') === 'true';
                    const isHidden = matches[0].hasAttribute('hidden');
                    if (selected === isHidden) {
                        hiddenMismatch.push({ id: cid, selected, isHidden });
                    }
                }
            }
            return { tabCount: tabs.length, missing, duplicates, hiddenMismatch };
        }"""
    )
    assert (
        audit["tabCount"] == 5
        and not audit["missing"]
        and not audit["duplicates"]
        and not audit["hiddenMismatch"]
    ), f"[{label}] TabBar aria-controls panel mismatch: {audit}"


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

    # Plan 2.2: Resize 320 -> 1440 and rapid clicks must keep pill aligned on active tab
    page.set_viewport_size({"width": 320, "height": 640})
    page.wait_for_timeout(160)
    tb1.click()
    page.wait_for_timeout(20)
    page.get_by_test_id("fixture-tabbar-2").click()
    page.set_viewport_size({"width": 1440, "height": 900})
    page.wait_for_timeout(380)
    aligned = page.evaluate(
        """() => {
            const pill = document.querySelector('[data-testid="fixture-tabbar"] [data-liqui-lens="pill"]');
            const activeTab = document.querySelector('[data-testid="fixture-tabbar"] [role="tab"][data-active]');
            if (!pill || !activeTab) return null;
            const pr = pill.getBoundingClientRect();
            const tr = activeTab.getBoundingClientRect();
            return { diffX: Math.abs(pr.x - tr.x), diffW: Math.abs(pr.width - tr.width) };
        }"""
    )
    assert aligned is not None and aligned["diffX"] <= 6 and aligned["diffW"] <= 8, (
        f"TabBar pill misaligned after 320->1440 resize & rapid click: {aligned}"
    )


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


def run_shell_smoke(url: str, screenshot_dir: Path | None = None) -> None:
    if screenshot_dir:
        screenshot_dir.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = launch_chromium(p)
        browser_version = browser.version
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

        page.goto(url, wait_until="networkidle")
        assert page.locator('[data-testid="liqui-app-shell"]').count() == 1, "Missing LiquiAppShell root"

        # 1. Head favicon + Desktop brand image verification (wait for complete + decode; verify broken asset fails)
        favicon_href = page.evaluate("() => document.querySelector('link[rel=\"icon\"]')?.getAttribute('href')")
        assert favicon_href == "/branding/studyhub-favicon.png", f"Unexpected favicon href: {favicon_href}"

        desktop_brand = wait_for_brand_image(page, "studyhub-logo.webp", timeout_ms=5000)

        # Negative self-check: confirm wait_for_brand_image fails if brand asset 404s
        bad_ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        bad_page = bad_ctx.new_page()
        bad_page.route("**/branding/studyhub-logo.webp", lambda r: r.fulfill(status=404, body=b""))
        bad_page.goto(url, wait_until="domcontentloaded")
        bad_failed_as_expected = False
        try:
            wait_for_brand_image(bad_page, "studyhub-logo.webp", timeout_ms=1200)
        except AssertionError:
            bad_failed_as_expected = True
        bad_ctx.close()
        assert bad_failed_as_expected, "Broken brand asset 404 did not fail wait_for_brand_image check"

        # 2. Landing ambient motion and the multi-course overview
        ambient = page.get_by_test_id("home-hero-ambient")
        glows = ambient.locator(".home-landing__glow")
        violet = glows.nth(0)
        assert glows.count() == 2
        page.wait_for_function(
            "el => el.getAnimations({subtree: true}).filter(a => a.playState === 'running').length === 2",
            arg=ambient.element_handle(),
            timeout=4000,
        )
        before = violet.evaluate("el => new DOMMatrix(getComputedStyle(el).transform).m41")
        page.wait_for_function(
            "({el, before}) => Math.abs(new DOMMatrix(getComputedStyle(el).transform).m41 - before) > 20",
            arg={"el": violet.element_handle(), "before": before},
            timeout=2000,
        )
        paint = glows.evaluate_all(
            "els => els.map(el => { const css = getComputedStyle(el); return [css.backgroundImage, css.filter, css.pointerEvents, css.animationIterationCount]; })"
        )
        assert all("radial-gradient" in glow[0] and glow[1:] == ["none", "none", "infinite"] for glow in paint), paint
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        page.wait_for_function(
            "el => el.getAnimations({subtree: true}).filter(a => a.playState === 'paused').length === 2",
            arg=ambient.element_handle(),
            timeout=4000,
        )
        page.evaluate("window.scrollTo(0, 0)")
        page.evaluate("document.documentElement.classList.add('reduce-transparency')")
        assert ambient.evaluate("el => getComputedStyle(el).display") == "none"
        page.evaluate("document.documentElement.classList.remove('reduce-transparency')")

        overview = page.get_by_test_id("home-workspace-preview")
        overview_courses = overview.get_by_role("list", name="Học phần đang mở")
        open_course_codes = ("IS2099", "MAT1052", "INT2210", "EPN1096", "PHI1002")
        for code in open_course_codes:
            assert overview_courses.get_by_role("button", name=re.compile(rf"^{code}\b")).is_visible()
        assert overview_courses.get_by_role("button", name=re.compile(r"TEMPLATE-101")).count() == 0
        overview_course_names = overview_courses.get_by_role("button").all_text_contents()

        showcase = overview.get_by_role("tablist", name="Cách học trên STUDYHUB")
        showcase.scroll_into_view_if_needed()
        cards = overview.locator(".home-workspace__cards")
        cards.scroll_into_view_if_needed()
        page.wait_for_function(
            "el => el.hasAttribute('data-in-view') && getComputedStyle(el.lastElementChild).opacity === '1'",
            arg=cards.element_handle(),
            timeout=4000,
        )
        indicator = showcase.locator(".home-showcase__indicator")
        first_indicator = indicator.evaluate("el => new DOMMatrix(getComputedStyle(el).transform).m41")
        showcase.get_by_role("tab", name="Học bài").focus()
        page.keyboard.press("ArrowRight")
        selected = showcase.get_by_role("tab", name="Thực hành")
        assert selected.get_attribute("aria-selected") == "true"
        panel = overview.get_by_role("tabpanel", name="Thực hành")
        assert selected.get_attribute("aria-controls") == panel.get_attribute("id")
        assert panel.get_by_role("heading", name="Thử nghiệm ngay trên trình duyệt").is_visible()
        assert panel.evaluate("el => getComputedStyle(el).animationName") == "home-panel-enter"
        page.wait_for_function(
            "({el, first}) => new DOMMatrix(getComputedStyle(el).transform).m41 > first + 10",
            arg={"el": indicator.element_handle(), "first": first_indicator},
            timeout=1500,
        )
        showcase.get_by_role("tab", name="Ôn thi").click()
        assert overview.get_by_role("tabpanel", name="Ôn thi").is_visible()
        page.evaluate("window.scrollTo(0, 0)")

        catalog = page.get_by_role("region", name="Danh mục Học phần")
        covers = catalog.locator(".course-cover-card__cover")
        assert covers.count() == len(open_course_codes)
        cover_colors = covers.evaluate_all("els => els.map(el => getComputedStyle(el).backgroundColor)")
        assert len(set(cover_colors)) == len(open_course_codes), cover_colors
        assert catalog.get_by_role("button", name=re.compile("^Tham gia học phần")).count() == len(open_course_codes)
        assert catalog.get_by_text(re.compile("TEMPLATE-101", re.I)).count() == 0
        for theme, canvas, card_bg in (
            ("Tối", "rgb(23, 23, 53)", "rgb(30, 32, 62)"),
            ("Sáng", "rgb(238, 237, 255)", "rgb(255, 255, 255)"),
        ):
            page.get_by_role("button", name=f"Chế độ {theme}").click()
            assert catalog.evaluate("el => getComputedStyle(el).backgroundColor") == canvas
            assert catalog.locator(".course-cover-card").first.evaluate(
                "el => getComputedStyle(el).backgroundColor"
            ) == card_bg
            assert covers.evaluate_all("els => els.map(el => getComputedStyle(el).backgroundColor)") == cover_colors
        course_font = catalog.locator(".course-cover-card__code").first.evaluate("el => getComputedStyle(el).fontFamily")
        assert "JetBrains Mono" not in course_font and "Be Vietnam Pro" in course_font, (
            f"Home catalog course code used unexpected font: {course_font}"
        )

        if screenshot_dir:
            page.screenshot(path=str(screenshot_dir / "task2-home-desktop-light.png"))

        # 3. Flat Home navigation, shared ARIA, and the animated workspace TabBar.
        tab_controls_ok = page.evaluate(
            """() => {
                const bar = document.querySelector('.lq-shell__nav .liqui-glass');
                const barClip = bar ? getComputedStyle(bar).clipPath : '';
                const barRect = bar ? bar.getBoundingClientRect() : null;
                const tabs = [...document.querySelectorAll('.lq-shell__nav [role="tab"]')];
                if (!barRect || (barClip && barClip !== 'none')) return { ok: false, reason: 'clipped bar: ' + barClip };
                const allFit = tabs.every(t => {
                    const tr = t.getBoundingClientRect();
                    const cid = t.getAttribute('aria-controls');
                    return cid && document.getElementById(cid) !== null && tr.right <= barRect.right + 1 && tr.left >= barRect.left - 1;
                });
                return { ok: tabs.length === 5 && allFit, tabs: tabs.map(t => t.textContent?.trim()) };
            }"""
        )
        assert tab_controls_ok.get("ok"), f"Shell TabBar aria-controls or tab bounds invalid: {tab_controls_ok}"

        pill_sel = '.lq-shell__nav [data-liqui-lens="pill"]'
        assert page.locator(pill_sel).count() == 0, "Home mounted the workspace selection pill"
        page.get_by_role("tab", name="Phòng Lab").click()
        scene_traj = sample_style_trajectory(page, '[data-testid="scene-transition-frame"]', duration_ms=420, interval_ms=14)
        pill_xs_or_scene = [
            (round(s.get("opacity", 1), 3), s.get("transform"))
            for s in scene_traj
            if s.get("present")
        ]
        assert any(op < 0.99 or (tr and tr != "none") for op, tr in pill_xs_or_scene), (
            f"Route switch lacked Motion enter/exit interpolation frames: {pill_xs_or_scene[:15]}"
        )

        page.locator(pill_sel).wait_for(state="visible", timeout=3000)
        page.get_by_role("tab", name="Tiến độ").click()
        pill_samples = sample_style_trajectory(page, pill_sel, duration_ms=360, interval_ms=12)
        distinct_xs = sorted({round(s["x"], 1) for s in pill_samples if s.get("present") and s.get("x") is not None})
        assert len(distinct_xs) >= 3, f"Shell TabBar pill did not slide through intermediate positions: xs={distinct_xs}"

        page.keyboard.press("Alt+1")
        page.wait_for_timeout(420)
        assert_tab_panel_integrity(page, "normal-motion-settled-home")

        # Rapid consecutive route clicks under normal motion must never leave missing or duplicate panel IDs
        for tab_name in ("Tiến độ", "Học tập", "Phòng Lab", "Luyện đề", "Trang chủ"):
            page.get_by_role("tab", name=tab_name).click()
        page.wait_for_timeout(480)
        assert_tab_panel_integrity(page, "normal-motion-rapid-routes")

        # Reduced-motion exact Codex repro: open Home with reduce, click Tiến độ, wait 850ms -> all 5 aria-controls targets exist uniquely
        rm_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        rm_page = rm_ctx.new_page()
        rm_errors: list[str] = []
        rm_page.on("pageerror", lambda err: rm_errors.append(str(err)))
        rm_page.goto(url, wait_until="networkidle")
        assert_tab_panel_integrity(rm_page, "reduced-motion-initial-home")
        rm_hero = rm_page.get_by_test_id("home-workspace-preview")
        assert rm_page.get_by_test_id("home-hero-ambient").evaluate("el => el.getAnimations({subtree: true}).length") == 0
        assert rm_page.locator("#home-landing-title").evaluate("el => getComputedStyle(el).animationName") == "none"
        rm_hero.get_by_role("tab", name="Ôn thi").click()
        assert rm_hero.get_by_role("tabpanel", name="Ôn thi").evaluate("el => getComputedStyle(el).animationName") == "none"
        assert rm_hero.locator(".home-showcase__indicator").evaluate("el => getComputedStyle(el).transitionDuration") == "0s"
        rm_page.get_by_role("tab", name="Tiến độ").click()
        rm_page.wait_for_timeout(850)
        assert_tab_panel_integrity(rm_page, "reduced-motion-dashboard-850ms")
        for tab_name in ("Học tập", "Phòng Lab", "Luyện đề", "Trang chủ"):
            rm_page.get_by_role("tab", name=tab_name).click()
        rm_page.wait_for_timeout(180)
        assert_tab_panel_integrity(rm_page, "reduced-motion-rapid-routes")
        assert not rm_errors, f"Console/page errors in reduced-motion check: {rm_errors}"
        rm_ctx.close()

        # 4. The Learn-only course picker changes the course and returns focus after Escape.
        course_trigger = page.get_by_test_id("global-course-select")
        assert course_trigger.count() == 0, "Home rendered the course picker"
        page.get_by_role("tab", name="Học tập").click()
        course_trigger.wait_for(state="visible", timeout=3000)
        course_trigger.focus()
        course_trigger.click()
        page.wait_for_timeout(180)
        assert page.get_by_role("option", name=re.compile("TEMPLATE-101", re.I)).count() == 0
        page.get_by_role("option", name=re.compile("Xác suất Thống kê", re.I)).click()
        page.wait_for_timeout(180)
        assert "MAT1052" in (course_trigger.text_content() or ""), "Global course select did not update trigger label"
        page.get_by_role("option", name=re.compile("Xác suất Thống kê", re.I)).wait_for(state="hidden", timeout=3000)
        course_trigger.focus()
        course_trigger.click()
        page.get_by_role("option", name=re.compile("Xác suất Thống kê", re.I)).wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        page.wait_for_function(
            "el => document.activeElement === el && el.getAttribute('aria-expanded') === 'false'",
            arg=course_trigger.element_handle(),
            timeout=3000,
        )
        for name in ("Tiến độ", "Phòng Lab", "Luyện đề", "Trang chủ"):
            page.get_by_role("tab", name=name).click()
            assert course_trigger.count() == 0, f"The course picker appeared in {name}"
        overview_courses.wait_for(state="visible", timeout=3000)
        assert overview_courses.get_by_role("button").all_text_contents() == overview_course_names, (
            "The Home overview changed after switching the global course"
        )

        # 5. Command Palette Tab/Shift+Tab isolation, empty ARIA sync, scroll sync, Footer/Focus-Tunnel focus recovery & Escape (1440px + 320px)
        search_btn = page.get_by_test_id("shell-search-trigger")
        search_btn.focus()
        search_btn.click()
        dlg = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg.wait_for(state="visible", timeout=3000)
        inp = dlg.get_by_role("combobox")
        inp.wait_for(state="visible", timeout=3000)
        input_element = inp.element_handle()
        is_input_focused = "el => document.activeElement === el"
        page.wait_for_function(is_input_focused, arg=input_element, timeout=3000)

        # Options must remain out of sequential Tab/Shift+Tab order
        assert dlg.get_by_role("option").count() > 0
        assert dlg.locator('[role="option"]:not([tabindex="-1"])').count() == 0
        for key in ("Tab", "Shift+Tab"):
            page.keyboard.press(key)
            page.wait_for_function(is_input_focused, arg=input_element, timeout=3000)

        # Empty query removes dangling aria-controls / aria-activedescendant; Enter does not navigate
        route_before_empty = page.evaluate("() => document.querySelector('.lq-shell__nav [role=\"tab\"][aria-selected=\"true\"]')?.textContent?.trim()")
        inp.fill("xyzzy-absent-studyhub")
        page.wait_for_timeout(80)
        empty_aria = page.evaluate(
            """() => {
                const el = document.querySelector('[role="combobox"][aria-label*="Tìm nhanh"]');
                return {
                    expanded: el?.getAttribute('aria-expanded'),
                    controls: el?.getAttribute('aria-controls'),
                    activedescendant: el?.getAttribute('aria-activedescendant'),
                };
            }"""
        )
        assert empty_aria["expanded"] == "false" and empty_aria["controls"] is None and empty_aria["activedescendant"] is None, (
            f"CommandPalette empty query left dangling ARIA attributes: {empty_aria}"
        )
        inp.press("Enter")
        page.wait_for_timeout(80)
        assert dlg.is_visible(), "Enter on empty CommandPalette unexpectedly closed dialog"
        assert page.evaluate("() => document.querySelector('.lq-shell__nav [role=\"tab\"][aria-selected=\"true\"]')?.textContent?.trim()") == route_before_empty

        # Clearing query restores listbox, aria-controls, and arrow navigation
        inp.fill("")
        page.wait_for_timeout(80)
        restored_aria = page.evaluate(
            """() => {
                const el = document.querySelector('[role="combobox"][aria-label*="Tìm nhanh"]');
                const cid = el?.getAttribute('aria-controls');
                return {
                    expanded: el?.getAttribute('aria-expanded'),
                    controls: cid,
                    targetCount: cid ? document.querySelectorAll('#' + CSS.escape(cid)).length : 0,
                    activedescendant: el?.getAttribute('aria-activedescendant'),
                };
            }"""
        )
        assert restored_aria["expanded"] == "true" and restored_aria["targetCount"] == 1 and restored_aria["activedescendant"], (
            f"CommandPalette did not restore ARIA after clearing query: {restored_aria}"
        )

        inp.press("ArrowUp")
        page.wait_for_timeout(80)
        cp_up = page.evaluate(
            """() => {
                const inp = document.activeElement;
                const ad = inp?.getAttribute('aria-activedescendant');
                const matches = ad ? document.querySelectorAll('#' + CSS.escape(ad)) : [];
                const opt = matches.length === 1 ? matches[0] : null;
                const sc = document.querySelector('[data-testid="command-palette-scroll"]');
                if (!opt || !sc) return null;
                const sr = sc.getBoundingClientRect();
                const or = opt.getBoundingClientRect();
                return { ad, count: matches.length, scrollTop: sc.scrollTop, optTop: or.top, optBot: or.bottom, scTop: sr.top, scBot: sr.bottom };
            }"""
        )
        assert cp_up and cp_up["count"] == 1 and cp_up["scrollTop"] > 0 and cp_up["optBot"] <= cp_up["scBot"] + 2 and cp_up["optTop"] >= cp_up["scTop"] - 2, (
            f"CommandPalette ArrowUp failed ARIA/scroll sync: {cp_up}"
        )

        # Escape restores focus to opener search_btn
        page.keyboard.press("Escape")
        dlg.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(80)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "shell-search-trigger", (
            "CommandPalette Escape did not restore focus to shell-search-trigger"
        )

        # 320px CommandPalette check via Ctrl+K -> Tab -> Escape
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(120)
        page.keyboard.press("Control+k")
        dlg_320 = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg_320.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Tab")
        page.wait_for_timeout(60)
        assert page.evaluate("() => document.activeElement?.getAttribute('role')") == "combobox"
        page.keyboard.press("Escape")
        dlg_320.wait_for(state="detached", timeout=3000)
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(120)

        page.keyboard.press("Control+k")
        dlg = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg.wait_for(state="visible", timeout=3000)
        inp = dlg.get_by_role("combobox")
        inp.fill("Study Streak")
        inp.press("Enter")
        dlg.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(440)
        assert page.get_by_text(re.compile("Study Streak Toàn Hub", re.I)).is_visible(), "CommandPalette Enter did not navigate to Dashboard"

        # Footer trigger -> switch to Dashboard -> focus MUST NOT land on BODY
        page.keyboard.press("Alt+1")
        page.wait_for_timeout(440)
        footer_search = page.get_by_role("button", name="Tìm kiếm toàn Hub")
        footer_search.scroll_into_view_if_needed()
        footer_search.click()
        dlg_ft = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg_ft.wait_for(state="visible", timeout=3000)
        dlg_ft.get_by_role("combobox").fill("Study Streak")
        dlg_ft.get_by_role("combobox").press("Enter")
        dlg_ft.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(440)
        active_tag_after_footer = page.evaluate("() => document.activeElement?.tagName")
        assert active_tag_after_footer and active_tag_after_footer != "BODY", (
            f"Focus dropped to BODY after Footer CommandPalette navigation: {active_tag_after_footer}"
        )

        # Learn -> Focus Tunnel toggle preserves Learn heading DOM instance and hides trigger -> focus MUST NOT land on BODY
        page.keyboard.press("Alt+3")
        page.wait_for_timeout(440)
        page.evaluate("() => { window.__lqLearnH1 = document.querySelector('#lq-scene-panel-learn h1'); }")
        assert page.evaluate("() => Boolean(window.__lqLearnH1)"), "Learn heading missing before Alt+F"
        page.get_by_test_id("shell-search-trigger").click()
        dlg_ftm = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg_ftm.wait_for(state="visible", timeout=3000)
        dlg_ftm.get_by_role("combobox").fill("Focus Tunnel")
        dlg_ftm.get_by_role("combobox").press("Enter")
        dlg_ftm.wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(240)
        assert page.evaluate("() => window.__lqLearnH1 === document.querySelector('#lq-scene-panel-learn h1')"), (
            "Learn heading DOM instance remounted when Focus Tunnel hid chrome"
        )
        active_tag_after_focus = page.evaluate("() => document.activeElement?.tagName")
        assert active_tag_after_focus and active_tag_after_focus != "BODY", (
            f"Focus dropped to BODY after Focus Tunnel toggled via CommandPalette: {active_tag_after_focus}"
        )
        page.keyboard.press("Alt+f")
        page.wait_for_timeout(160)
        assert page.evaluate("() => window.__lqLearnH1 === document.querySelector('#lq-scene-panel-learn h1')"), (
            "Learn heading DOM instance remounted when Focus Tunnel restored chrome"
        )

        page.keyboard.press("Control+k")
        dlg2 = page.get_by_role("dialog", name=re.compile("Tìm kiếm nhanh STUDYHUB", re.I))
        dlg2.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        dlg2.wait_for(state="detached", timeout=3000)

        # Return to Dashboard for dark toggle screenshot
        page.keyboard.press("Alt+2")
        page.wait_for_timeout(440)

        # 6. Changelog Dialog open + Escape focus return
        ver_btn = page.get_by_role("button", name=re.compile("Xem nhật ký cập nhật", re.I)).first
        ver_btn.focus()
        ver_btn.click()
        cl_dlg = page.get_by_role("dialog", name=re.compile("Nhật ký Cập nhật", re.I))
        cl_dlg.wait_for(state="visible", timeout=3000)
        page.keyboard.press("Escape")
        cl_dlg.wait_for(state="detached", timeout=3000)

        # 7. Theme ToggleGroup + reload persistence + dark desktop capture
        page.get_by_role("button", name="Chế độ Tối").click()
        page.wait_for_timeout(120)
        assert page.evaluate("() => document.documentElement.classList.contains('dark')"), "Dark class not applied"
        if screenshot_dir:
            page.screenshot(path=str(screenshot_dir / "task2-dashboard-desktop-dark.png"))
        page.reload(wait_until="networkidle")
        assert page.evaluate("() => document.documentElement.classList.contains('dark')"), "Dark theme did not persist across reload"

        # 8. Header clipping + elementFromPoint hit-test across 320..1440 (incl. 820, 821, 900, 980, 1024), mobile 44x44 & Home 320px anchor offset
        page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
        assert page.evaluate("() => window.scrollY") > 0
        page.keyboard.press("Alt+1")
        page.wait_for_timeout(440)
        assert page.evaluate("() => window.scrollY") == 0, "Returning Home did not bring back the landing header"
        overflow_report: dict[int, dict[str, Any]] = {}
        for vw, vh in ((1440, 900), (1120, 800), (1024, 768), (980, 800), (900, 800), (821, 800), (820, 800), (768, 1024), (390, 844), (320, 568)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(160)
            ov = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            hdr_audit = page.evaluate(
                """() => {
                    const controls = [...document.querySelectorAll('.lq-shell__header button, .lq-shell__header [role="combobox"], .lq-shell__header [role="tab"]')];
                    const clipped = [];
                    const blocked = [];
                    for (const el of controls) {
                        const cs = getComputedStyle(el);
                        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                        const r = el.getBoundingClientRect();
                        if (r.width === 0 || r.height === 0) continue;
                        if (r.left < -0.5 || r.right > window.innerWidth + 0.5) {
                            clipped.push({ label: el.getAttribute('aria-label') || el.textContent?.trim(), left: r.left, right: r.right, vw: window.innerWidth });
                        }
                        const cx = Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 1);
                        const cy = Math.min(Math.max(r.top + r.height / 2, 1), window.innerHeight - 1);
                        const hit = document.elementFromPoint(cx, cy);
                        if (!hit || (!el.contains(hit) && !hit.contains(el))) {
                            blocked.push({ label: el.getAttribute('aria-label') || el.textContent?.trim(), hitTag: hit?.tagName });
                        }
                    }
                    return { count: controls.length, clipped, blocked };
                }"""
            )
            assert ov <= 0, f"Horizontal overflow detected at {vw}px: +{ov}px"
            assert not hdr_audit["clipped"], f"Header control clipped outside {vw}px viewport: {hdr_audit['clipped']}"
            assert not hdr_audit["blocked"], f"Header control failed hit-test at {vw}px: {hdr_audit['blocked']}"
            overflow_report[vw] = {"overflowPx": ov, "headerControlsOk": hdr_audit["count"]}

            if vw in (768, 390, 320):
                wait_for_brand_image(page, "studyhub-logo.webp", timeout_ms=5000)
            if vw == 320:
                assert glows.evaluate_all("els => els.map(el => getComputedStyle(el).animationName)") == ["home-violet-drift", "none"]
                assert showcase.evaluate("el => el.scrollWidth === el.clientWidth"), "Home study tab labels overflow at 320px"
                course_targets = overview_courses.get_by_role("button").evaluate_all(
                    "buttons => buttons.map(btn => ({height: btn.getBoundingClientRect().height, overflows: btn.scrollWidth > btn.clientWidth}))"
                )
                assert all(target["height"] >= 44 and not target["overflows"] for target in course_targets), course_targets
                assert covers.evaluate_all("els => els.every(el => el.scrollWidth <= el.clientWidth)"), "Course cover overflow at 320px"
                mobile_targets = page.evaluate(
                    """() => {
                        const ids = ['[data-testid="shell-search-trigger"]', '.lq-shell__brand-btn', '[data-testid="home-primary-cta"]'];
                        const tabs = [...document.querySelectorAll('.lq-shell__nav [role="tab"]')];
                        const boxes = [...ids.map(sel => document.querySelector(sel)), ...document.querySelectorAll('.lq-shell__theme-toggle')].map(el => {
                            const r = el?.getBoundingClientRect();
                            return { target: el?.getAttribute('aria-label') || el?.textContent, w: r ? Math.round(r.width) : 0, h: r ? Math.round(r.height) : 0 };
                        });
                        const tabBoxes = tabs.map(el => {
                            const r = el.getBoundingClientRect();
                            return { label: el.textContent?.trim(), w: Math.round(r.width), h: Math.round(r.height) };
                        });
                        return { boxes, tabBoxes };
                    }"""
                )
                for b in mobile_targets["boxes"]:
                    assert b["w"] >= 44 and b["h"] >= 44, f"320px primary target {b['target']} smaller than 44x44: {b}"
                for tb in mobile_targets["tabBoxes"]:
                    assert tb["h"] >= 44, f"320px TabBar tab smaller than 44px height: {tb}"

                # Home mobile 320px anchors must focus their heading and clear the sticky header.
                for btn_label, sec_sel in (("Phương pháp ↓", "#methodology h2"), ("Học phần ↓", "#course-catalog h2"), ("Chọn học phần", "#course-catalog h2")):
                    page.evaluate("() => window.scrollTo(0, 0)")
                    page.wait_for_timeout(80)
                    page.get_by_role("button", name=btn_label).click()
                    page.wait_for_timeout(450)
                    assert page.locator(sec_sel).evaluate("el => el === document.activeElement"), sec_sel
                    anchor_box = page.evaluate(
                        """(s) => {
                            const h = document.querySelector(s)?.getBoundingClientRect();
                            const hdr = document.querySelector('.lq-shell__header')?.getBoundingClientRect();
                            return h && hdr ? { hTop: h.top, hdrBottom: hdr.bottom } : null;
                        }""",
                        sec_sel,
                    )
                    assert anchor_box and anchor_box["hTop"] >= anchor_box["hdrBottom"] - 1, (
                        f"320px Home anchor {sec_sel} covered by sticky header: {anchor_box}"
                    )

            if vw == 390 and screenshot_dir:
                page.evaluate("() => window.scrollTo(0, 0)")
                page.wait_for_timeout(80)
                page.screenshot(path=str(screenshot_dir / "task2-home-mobile-dark.png"))

        assert not console_errors, f"Console errors during shell smoke: {console_errors}"
        browser.close()
    print(json.dumps({"browserVersion": browser_version, "overflowPx": overflow_report}, indent=2))
    print("SHELL_SMOKE_PASS")


def run_dashboard_smoke(url: str, screenshot_dir: Path | None = None) -> None:
    if screenshot_dir:
        screenshot_dir.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = launch_chromium(p)
        browser_version = browser.version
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

        # Seed mild activity so AlertDialog Cancel vs Confirm actually distinguishes preservation vs reset
        page.goto(url, wait_until="networkidle")
        page.evaluate(
            """() => {
                localStorage.setItem('studyhub_global_v2', JSON.stringify({
                    activeRoute: 'dashboard',
                    activeCourseId: 'is2099',
                    focusMode: false,
                    streak: { currentStreak: 4, longestStreak: 7, lastStudyDate: '2026-12-01' },
                    dailyActivityByDate: { '2026-12-01': 2 },
                    dailyGoalTarget: 5,
                    examAttempts: [],
                }));
            }"""
        )
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(240)

        # 1. Hero DotPattern static & non-interactive + Hero Progress Orbit ring
        dot = page.get_by_test_id("dashboard-hero-dotpattern")
        dot.wait_for(state="attached", timeout=4000)
        assert dot.evaluate("el => getComputedStyle(el).pointerEvents") == "none", "DotPattern intercepted pointers"

        orbit = page.get_by_test_id("dashboard-hero-orbit")
        orbit.wait_for(state="visible", timeout=4000)
        assert "%" in (orbit.text_content() or ""), "Dashboard Hero progress orbit missing percentage"

        # 2. AlertDialog Cancel preserves streak, Confirm resets once
        reset_btn = page.get_by_role("button", name="Đặt lại Streak")
        reset_btn.focus()
        reset_btn.click()
        adlg = page.get_by_role("alertdialog")
        adlg.wait_for(state="visible", timeout=3000)
        adlg.get_by_role("button", name="Hủy").click()
        adlg.wait_for(state="detached", timeout=3000)
        assert json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))["streak"]["currentStreak"] == 4

        # 3. Scroll near bottom, tag Hero/Heatmap/History DOM nodes, switch 7-module IS2099 -> 6-module PHI1002
        page.evaluate(
            """() => {
                window.__dashNodes = {
                    hero: document.querySelector('[data-testid="dashboard-hero-spotlight"]'),
                    heatmap: document.querySelector('[data-testid="dashboard-heatmap-card"]'),
                    history: document.querySelector('[data-testid="dashboard-history-card"]'),
                };
                window.scrollTo(0, Math.max(0, document.documentElement.scrollHeight - window.innerHeight - 20));
            }"""
        )
        page.wait_for_timeout(120)
        scroll_before = page.evaluate("() => window.scrollY")

        ind_sel = '[data-testid="dashboard-course-tabs-indicator"]'
        before_ind = snapshot_element(page, ind_sel)
        assert before_ind.get("present"), f"Dashboard TabsIndicator hidden: {before_ind}"

        phi_tab = page.get_by_role("tab", name=re.compile("PHI1002", re.I))
        phi_tab.click()
        ind_samples = sample_style_trajectory(page, ind_sel, duration_ms=320, interval_ms=12)
        distinct_xs = sorted({round(s["x"], 1) for s in ind_samples if s.get("present") and s.get("x") is not None})
        assert len(distinct_xs) >= 3, f"Dashboard TabsIndicator teleported without intermediate slide frames: xs={distinct_xs}"

        page.wait_for_timeout(120)
        scroll_after = page.evaluate("() => window.scrollY")
        scroll_delta = abs(scroll_after - scroll_before)
        assert scroll_delta <= 2.0, f"Scroll jumped by {scroll_delta}px (> 2px) when switching to shorter 6-module course"

        nodes_same = page.evaluate(
            """() => {
                const n = window.__dashNodes;
                return n.hero === document.querySelector('[data-testid="dashboard-hero-spotlight"]')
                    && n.heatmap === document.querySelector('[data-testid="dashboard-heatmap-card"]')
                    && n.history === document.querySelector('[data-testid="dashboard-history-card"]');
            }"""
        )
        assert nodes_same, "Hero, Heatmap, or History DOM node remounted on local Dashboard tab switch"
        assert json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))["activeCourseId"] == "is2099"

        if screenshot_dir:
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(80)
            page.screenshot(path=str(screenshot_dir / "task3-dashboard-desktop-light.png"))

        # 4. Keyboard Left/Right arrows move viewed tab & focus
        phi_tab.focus()
        page.keyboard.press("ArrowLeft")
        page.wait_for_timeout(160)
        assert "EPN1096" in (page.evaluate("() => document.activeElement?.textContent") or ""), (
            "ArrowLeft did not focus previous Dashboard course tab"
        )

        # 5. Tablet (768) + Mobile (390 & 320) horizontal tab scroll & zero hidden card clipping
        page.get_by_role("button", name="Chế độ Tối").click()
        overflow_report: dict[int, int] = {}
        for vw, vh in ((1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(160)
            ov = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            cards_fit = page.evaluate(
                """() => {
                    const sels = ['[data-testid="dashboard-hero-spotlight"]', '[data-testid="dashboard-heatmap-card"]', '[data-testid="dashboard-history-card"]', '[data-testid="dashboard-tabs-scroll"]'];
                    return sels.map(s => {
                        const r = document.querySelector(s)?.getBoundingClientRect();
                        return { s, right: r ? Math.round(r.right) : 0, vw: window.innerWidth };
                    });
                }"""
            )
            overflow_report[vw] = ov
            assert ov <= 0, f"Dashboard overflow at {vw}px: +{ov}px"
            for cf in cards_fit:
                assert cf["right"] <= cf["vw"] + 1, f"Dashboard card {cf['s']} clipped past right edge at {vw}px: {cf}"
            if vw == 390 and screenshot_dir:
                page.screenshot(path=str(screenshot_dir / "task3-dashboard-mobile-dark.png"))

        tab_rail_ok = page.evaluate(
            """() => {
                const sc = document.querySelector('[data-testid="dashboard-tabs-scroll"]');
                const tabs = [...(sc?.querySelectorAll('[role="tab"]') || [])];
                const box = tabs.map(t => ({ w: Math.round(t.getBoundingClientRect().width), h: Math.round(t.getBoundingClientRect().height) }));
                return sc ? { sw: sc.scrollWidth, cw: sc.clientWidth, vw: window.innerWidth, tabs: box } : null;
            }"""
        )
        assert tab_rail_ok and tab_rail_ok["cw"] <= 320 and tab_rail_ok["sw"] > tab_rail_ok["cw"], (
            f"320px Dashboard tab rail missing horizontal scroll geometry: {tab_rail_ok}"
        )
        assert all(t["h"] >= 44 for t in tab_rail_ok["tabs"]), f"320px Dashboard course tabs below 44px touch target height: {tab_rail_ok}"
        tab_widths = [t["w"] for t in tab_rail_ok["tabs"]]
        assert max(tab_widths) - min(tab_widths) <= 2, f"Dashboard course tabs unequal widths: {tab_widths}"

        # Changing the course in Learn selects its tab when returning to Dashboard.
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(120)
        page.get_by_role("tab", name="Học tập").click()
        page.get_by_test_id("global-course-select").click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("Xác suất Thống kê", re.I)).click()
        page.get_by_role("tab", name="Tiến độ", exact=True).click()
        page.wait_for_timeout(440)
        assert "Xác suất" in (page.locator("h2", has_text="Tiến độ từng Chặng").text_content() or ""), (
            "Global course switch did not resync local Dashboard progress tab"
        )

        # 6. Real reduced motion collapses TabsIndicator transitionDuration to 0s
        cdp = context.new_cdp_session(page)
        cdp.send("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]})
        page.wait_for_timeout(80)
        ind_dur = page.evaluate("() => getComputedStyle(document.querySelector('[data-testid=\"dashboard-course-tabs-indicator\"]')).transitionDuration")
        assert ind_dur == "0s", f"Dashboard TabsIndicator transitionDuration stayed {ind_dur} under reduced motion"

        # 7. AlertDialog Confirm resets streak/activity once
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(80)
        page.get_by_role("button", name="Đặt lại Streak").click()
        adlg2 = page.get_by_role("alertdialog")
        adlg2.wait_for(state="visible", timeout=3000)
        adlg2.get_by_role("button", name="Xác nhận đặt lại").click()
        adlg2.wait_for(state="detached", timeout=3000)
        assert json.loads(page.evaluate("() => localStorage.getItem('studyhub_global_v2')"))["streak"]["currentStreak"] == 0

        assert not console_errors, f"Console errors during dashboard smoke: {console_errors}"
        browser.close()

    print(
        json.dumps(
            {
                "indicatorDistinctXs": distinct_xs,
                "scrollDeltaPx": round(scroll_delta, 2),
                "overflowPx": overflow_report,
                "mobileTabRail320": tab_rail_ok,
                "reducedMotionIndicatorDur": ind_dur,
            },
            indent=2,
        )
    )
    print("DASHBOARD_SMOKE_PASS")


def run_learn_smoke(url: str, screenshot_dir: Path | None = None) -> None:
    if screenshot_dir:
        screenshot_dir.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = launch_chromium(p)
        browser_version = browser.version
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

        # 1. Desktop IS2099 Learn: grouped Lesson Select motion + Escape focus return
        page.goto(url, wait_until="networkidle")
        page.get_by_role("tab", name="Học tập").click()
        page.wait_for_timeout(440)
        lesson_sel = page.get_by_test_id("lesson-switcher-select")
        lesson_sel.wait_for(state="visible", timeout=4000)

        # 1a. Complete Step 1 of Lesson 1.1 -> Focus Mode -> keyboard Collapsible reopen (aria-expanded)
        page.get_by_role("button", name=re.compile("Tiếp tục bước tiếp theo", re.I)).click()
        page.wait_for_timeout(120)
        focus_sw = page.get_by_role("switch", name="Tập trung")
        focus_sw.click()
        page.wait_for_timeout(140)
        reopen_btn = page.locator('[role="button"][aria-expanded]').filter(has_text="Bước 1").first
        assert "Mở lại" in (reopen_btn.text_content() or "")
        assert reopen_btn.get_attribute("aria-expanded") == "false"
        reopen_btn.focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(100)
        assert reopen_btn.get_attribute("aria-expanded") == "true"
        assert "Thu gọn" in (reopen_btn.text_content() or "")
        page.keyboard.press(" ")
        page.wait_for_timeout(100)
        assert reopen_btn.get_attribute("aria-expanded") == "false"
        page.keyboard.press("Alt+f")
        page.wait_for_timeout(140)
        assert focus_sw.get_attribute("aria-checked") == "false"

        lesson_sel.focus()
        lesson_sel.click()
        popup_sel = '[role="listbox"]'
        open_traj = sample_style_trajectory(page, popup_sel, duration_ms=220, interval_ms=14)
        assert any(s.get("present") for s in open_traj), "Lesson Select popup did not open"
        page.get_by_role("option", name=re.compile(r"^1\.2\b")).click()
        page.wait_for_timeout(220)
        assert "1.2" in (page.locator("#lq-scene-panel-learn h1").text_content() or ""), (
            "Lesson Select did not update Learn heading to 1.2"
        )

        lesson_sel.focus()
        lesson_sel.click()
        page.wait_for_timeout(160)
        page.keyboard.press("Escape")
        page.wait_for_timeout(200)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "lesson-switcher-select", (
            "Lesson Select did not restore focus after Escape"
        )

        if screenshot_dir:
            page.screenshot(path=str(screenshot_dir / "task4-learn-desktop-light.png"))

        # 2. Focus Switch + Alt+F sync and Learn heading DOM node preservation
        page.evaluate("() => { window.__lqLearnH1 = document.querySelector('#lq-scene-panel-learn h1'); }")
        focus_sw = page.get_by_role("switch", name="Tập trung")
        assert focus_sw.get_attribute("aria-checked") == "false"
        focus_sw.click()
        page.wait_for_timeout(140)
        assert focus_sw.get_attribute("aria-checked") == "true"
        assert page.locator(".lq-shell__header").count() == 0, "Focus Switch did not hide shell chrome"
        assert page.evaluate("() => window.__lqLearnH1 === document.querySelector('#lq-scene-panel-learn h1')"), (
            "Focus Switch remounted Learn heading DOM node"
        )
        page.keyboard.press("Alt+f")
        page.wait_for_timeout(140)
        assert focus_sw.get_attribute("aria-checked") == "false"
        assert page.locator(".lq-shell__header").count() == 1, "Alt+F did not restore shell chrome"
        assert page.evaluate("() => window.__lqLearnH1 === document.querySelector('#lq-scene-panel-learn h1')"), (
            "Alt+F remounted Learn heading DOM node"
        )

        # 3. ReferenceDrawer: MAT1052 Z/t table scroll + course-aware tab fallback + Escape trigger focus return
        course_sel = page.get_by_test_id("global-course-select")
        course_sel.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("Xác suất Thống kê", re.I)).click()
        page.wait_for_timeout(220)

        ref_btn = page.get_by_test_id("open-reference-drawer-btn")
        ref_btn.focus()
        ref_btn.click()
        drawer_sel = '[role="dialog"][aria-label="Sổ tay Ký hiệu và Công thức chuẩn UET"]'
        drawer_traj = sample_style_trajectory(page, drawer_sel, duration_ms=420, interval_ms=16)
        assert any(s.get("present") for s in drawer_traj), "ReferenceDrawer did not open"
        assert page.locator(drawer_sel).get_attribute("data-swipe-direction") == "right", (
            "Desktop ReferenceDrawer must dock to right"
        )

        page.get_by_role("tab", name=re.compile("Bảng tra Z & Student-t", re.I)).click()
        page.wait_for_timeout(220)
        scroll_metrics = page.evaluate(
            """() => {
                const sc = document.querySelector('[data-testid="reference-drawer-scroll"]');
                if (!sc) return null;
                sc.scrollTop = 120;
                return { sh: sc.scrollHeight, ch: sc.clientHeight, st: sc.scrollTop };
            }"""
        )
        assert scroll_metrics and scroll_metrics["sh"] > scroll_metrics["ch"] and scroll_metrics["st"] > 0, (
            f"ReferenceDrawer Z/t body failed scroll check: {scroll_metrics}"
        )
        if screenshot_dir:
            page.screenshot(path=str(screenshot_dir / "task4-learn-drawer-desktop.png"))

        page.keyboard.press("Escape")
        page.locator(drawer_sel).wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(60)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "open-reference-drawer-btn", (
            f"ReferenceDrawer did not restore focus to Sổ tay Ký hiệu trigger after Escape (got {page.evaluate('() => document.activeElement?.outerHTML')})"
        )

        # Mobile 390x844 bottom sheet + close button focus return
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(160)
        ref_btn.focus()
        ref_btn.click()
        page.locator(drawer_sel).wait_for(state="visible", timeout=3000)
        assert page.locator(drawer_sel).get_attribute("data-swipe-direction") == "down", (
            "Mobile ReferenceDrawer must use bottom sheet (down)"
        )
        page.get_by_role("button", name="Đóng sổ tay").click()
        page.locator(drawer_sel).wait_for(state="detached", timeout=3000)
        page.wait_for_timeout(60)
        assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "open-reference-drawer-btn", (
            f"Mobile ReferenceDrawer did not restore focus to trigger after close button (got {page.evaluate('() => document.activeElement?.outerHTML')})"
        )

        # 3b. TopStudyBar Toolbar tabstop sync across 1440px <-> 320px/390px/1023px/1024px + Học dẫn dắt Space toggle + 44x44 touch hitboxes
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(140)
        ref_btn = page.get_by_test_id("open-reference-drawer-btn")
        ref_btn.focus()
        page.keyboard.press("ArrowLeft")
        page.wait_for_timeout(80)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-label')") == "Đặt lại tiến độ", (
            "Desktop ArrowLeft from Sổ tay Ký hiệu did not reach Đặt lại tiến độ"
        )
        page.keyboard.press("ArrowLeft")
        page.wait_for_timeout(80)
        guided_label = page.evaluate("() => document.activeElement?.getAttribute('aria-label')")
        assert guided_label == "Học dẫn dắt", f"Desktop ArrowLeft skipped Học dẫn dắt: got {guided_label}"
        page.keyboard.press(" ")
        page.wait_for_timeout(100)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-pressed')") == "true", (
            "Space did not toggle Học dẫn dắt pressed state once"
        )
        page.keyboard.press(" ")
        page.wait_for_timeout(100)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-pressed')") == "false"

        # Exact repro: Sổ tay -> ArrowLeft -> Đặt lại tiến độ -> shrink to 320px & 390px -> lesson select -> Tab -> MUST hit Sổ tay Ký hiệu
        ref_btn.focus()
        page.keyboard.press("ArrowLeft")
        page.wait_for_timeout(80)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-label')") == "Đặt lại tiến độ"

        touch_boxes: dict[int, dict[str, Any]] = {}
        for vw, vh in ((320, 568), (390, 844)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(160)
            lesson_sel.focus()
            page.keyboard.press("Tab")
            page.wait_for_timeout(80)
            tab_landed = page.evaluate("() => document.activeElement?.getAttribute('data-testid')")
            assert tab_landed == "open-reference-drawer-btn", (
                f"At {vw}px after shrinking from desktop Toolbar, Tab skipped Sổ tay Ký hiệu and hit {page.evaluate('() => document.activeElement?.outerHTML')}"
            )
            open_box = page.evaluate(
                "() => { const r = document.querySelector('[data-testid=\"open-reference-drawer-btn\"]')?.getBoundingClientRect(); return r ? { w: Math.round(r.width), h: Math.round(r.height) } : null; }"
            )
            assert open_box and open_box["w"] >= 44 and open_box["h"] >= 44, (
                f"open-reference-drawer-btn below 44x44 at {vw}px: {open_box}"
            )
            page.keyboard.press("Enter")
            page.locator(drawer_sel).wait_for(state="visible", timeout=3000)
            close_box = page.evaluate(
                "() => { const r = document.querySelector('[aria-label=\"Đóng sổ tay\"]')?.getBoundingClientRect(); return r ? { w: Math.round(r.width), h: Math.round(r.height) } : null; }"
            )
            assert close_box and close_box["w"] >= 44 and close_box["h"] >= 44, (
                f"Close drawer button below 44x44 at {vw}px: {close_box}"
            )
            touch_boxes[vw] = {"open": open_box, "close": close_box}
            page.keyboard.press("Escape")
            page.locator(drawer_sel).wait_for(state="detached", timeout=3000)
            page.wait_for_timeout(80)
            assert page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "open-reference-drawer-btn"

        # Check reduced motion 320px click + reverse resize across 1023/1024px
        cdp_learn = context.new_cdp_session(page)
        cdp_learn.send("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]})
        page.set_viewport_size({"width": 320, "height": 568})
        page.wait_for_timeout(100)
        ref_btn.click()
        page.locator(drawer_sel).wait_for(state="visible", timeout=3000)
        page.get_by_role("button", name="Đóng sổ tay").click()
        page.locator(drawer_sel).wait_for(state="detached", timeout=3000)
        cdp_learn.send("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "no-preference"}]})

        page.set_viewport_size({"width": 1023, "height": 800})
        page.wait_for_timeout(120)
        assert page.get_by_role("button", name="Đặt lại tiến độ").count() == 0
        page.set_viewport_size({"width": 1024, "height": 800})
        page.wait_for_timeout(140)
        ref_btn.focus()
        page.keyboard.press("ArrowLeft")
        page.wait_for_timeout(80)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-label')") == "Đặt lại tiến độ", (
            "Reverse resize across 1023->1024px did not restore desktop Toolbar arrow navigation"
        )

        # Verify Drawer tabpanel ARIA uniqueness on IS2099 & MAT1052
        for course_pat in ("Cơ sở dữ liệu", "Xác suất Thống kê"):
            course_sel.click()
            page.wait_for_timeout(150)
            page.get_by_role("option", name=re.compile(course_pat, re.I)).click()
            page.wait_for_timeout(200)
            ref_btn.click()
            page.locator(drawer_sel).wait_for(state="visible", timeout=3000)
            drawer_tab_audit = page.evaluate(
                """(dsel) => {
                    const d = document.querySelector(dsel);
                    const tabs = [...(d?.querySelectorAll('[role="tab"]') || [])];
                    return tabs.map(t => {
                        const cid = t.getAttribute('aria-controls');
                        const matches = cid ? document.querySelectorAll('#' + CSS.escape(cid)) : [];
                        const p = matches.length === 1 ? matches[0] : null;
                        return { text: t.textContent?.trim(), count: matches.length, hasLabel: Boolean(p?.getAttribute('aria-labelledby')?.includes(t.id)) };
                    });
                }""",
                drawer_sel,
            )
            assert drawer_tab_audit and all(t["count"] == 1 and t["hasLabel"] for t in drawer_tab_audit), (
                f"Drawer ARIA tabpanel integrity failed for {course_pat}: {drawer_tab_audit}"
            )
            page.keyboard.press("Escape")
            page.locator(drawer_sel).wait_for(state="detached", timeout=3000)

        # 4. PHI1002 Dual-Coding image + text anchor + TipTap caret & range selection + resize + reload
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(160)
        course_sel.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile("CNXHKH|PHI1002", re.I)).click()
        page.wait_for_timeout(280)

        page.get_by_role("button", name=re.compile("Tóm tắt nhớ ảnh", re.I)).click()
        page.wait_for_timeout(160)

        # Wait for q1-b1 mnemonic image load + decode
        q1_img_ok = page.wait_for_function(
            """() => {
                const img = document.querySelector('[data-testid="essay-summary-reading-q1-b1"] img');
                return Boolean(img && img.complete && img.naturalWidth > 0 && img.src.includes('q1-b1.jpg'));
            }""",
            timeout=5000,
        )
        assert q1_img_ok, "PHI1002 q1-b1 mnemonic image did not load"

        # Check block without artwork (cnxhkh-q03 -> q3-b1 keeps text anchor, 0 imgs)
        lesson_sel.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile(r"^Câu 3\b", re.I)).click()
        page.wait_for_timeout(220)
        page.get_by_role("button", name=re.compile("Tóm tắt nhớ ảnh", re.I)).click()
        page.wait_for_timeout(160)
        assert page.locator('[data-testid^="essay-summary-reading-"] img').count() == 0, (
            "Text-anchor-only PHI1002 question unexpectedly rendered mnemonic images"
        )
        assert page.locator('[data-testid^="essay-summary-reading-"]').first.text_content()

        # Return to Question 1, open Block 1 editor -> image hides, TipTap preserves range across Font/Size Selects
        lesson_sel.click()
        page.wait_for_timeout(160)
        page.get_by_role("option", name=re.compile(r"^Câu 1\b", re.I)).click()
        page.wait_for_timeout(220)
        page.get_by_role("button", name=re.compile(r"Đã đọc xong", re.I)).first.click()
        page.wait_for_timeout(200)
        assert page.locator('[data-testid="essay-summary-reading-q1-b1"] img').count() == 0, (
            "q1-b1 mnemonic image remained visible after opening editor"
        )

        # Verify TipTap caret marks (Font + Size + Bold + Italic -> type -> check new text HTML)
        editor_loc = page.locator('[aria-label^="Bài viết phần "]').first
        editor_loc.wait_for(state="visible", timeout=3000)
        editor_loc.click()
        page.get_by_label("Phông chữ").click()
        page.wait_for_timeout(120)
        page.get_by_role("option", name=re.compile("Trang trọng", re.I)).click()
        page.wait_for_timeout(200)
        page.get_by_label("Cỡ chữ").click()
        page.wait_for_timeout(120)
        page.get_by_role("option", name="19px").click()
        page.wait_for_timeout(200)
        page.get_by_role("button", name="In đậm").click()
        page.get_by_role("button", name="In nghiêng").click()
        page.keyboard.type("Chữ đậm nghiêng")
        caret_html = editor_loc.evaluate("el => el.innerHTML")
        assert (
            ("<strong>" in caret_html or "<b>" in caret_html)
            and ("<em>" in caret_html or "<i>" in caret_html)
            and "Georgia" in caret_html
            and "19px" in caret_html
        ), f"Caret Font+Size+Bold+Italic marks did not apply to typed text: {caret_html}"
        # Clear caret marks & reset text before range check
        editor_loc.click()
        page.keyboard.press("Control+a")
        page.keyboard.press("Backspace")
        page.get_by_label("Phông chữ").click()
        page.wait_for_timeout(100)
        page.get_by_role("option", name=re.compile("Mặc định", re.I)).click()
        page.wait_for_timeout(180)
        page.get_by_label("Cỡ chữ").click()
        page.wait_for_timeout(100)
        page.get_by_role("option", name="15px").click()
        page.wait_for_timeout(180)
        if page.get_by_role("button", name="In đậm").get_attribute("aria-pressed") == "true":
            page.get_by_role("button", name="In đậm").click()
        if page.get_by_role("button", name="In nghiêng").get_attribute("aria-pressed") == "true":
            page.get_by_role("button", name="In nghiêng").click()
        page.keyboard.type("Mở đầu Cụm từ cần tô đoạn cuối.")
        page.keyboard.press("Enter")
        page.keyboard.type("Khối hai giữ nguyên.")
        page.wait_for_timeout(120)

        # Select strictly 'Cụm từ cần tô' inside Paragraph 1 and store exact DOM reference
        selected_ok = page.evaluate(
            """() => {
                const ed = document.querySelector('[aria-label^="Bài viết phần "]');
                window.__lqPhiEditor = ed;
                const p0 = ed?.querySelectorAll('p')[0];
                if (!p0) return false;
                const walker = document.createTreeWalker(p0, NodeFilter.SHOW_TEXT);
                let tn = null;
                while (walker.nextNode()) {
                    if (walker.currentNode.textContent && walker.currentNode.textContent.includes('Cụm từ cần tô')) {
                        tn = walker.currentNode;
                        break;
                    }
                }
                if (!tn || !tn.textContent) return false;
                const start = tn.textContent.indexOf('Cụm từ cần tô');
                if (start < 0) return false;
                const r = document.createRange();
                r.setStart(tn, start);
                r.setEnd(tn, start + 'Cụm từ cần tô'.length);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(r);
                document.dispatchEvent(new Event('selectionchange'));
                return true;
            }"""
        )
        assert selected_ok, "Could not select substring inside PHI1002 TipTap editor"
        page.wait_for_timeout(80)

        page.get_by_label("Phông chữ").click()
        page.wait_for_timeout(140)
        page.get_by_role("option", name=re.compile("Trang trọng", re.I)).click()
        page.wait_for_timeout(220)

        page.get_by_label("Cỡ chữ").click()
        page.wait_for_timeout(140)
        page.get_by_role("option", name="19px").click()
        page.wait_for_timeout(240)

        range_audit = page.evaluate(
            """() => {
                const ed = document.querySelector('[aria-label^="Bài viết phần "]');
                const ps = ed?.querySelectorAll('p') || [];
                const p0Html = ps[0]?.innerHTML || '';
                const p1Html = ps[1]?.innerHTML || '';
                const sel = window.getSelection();
                return {
                    p0Html,
                    p1Html,
                    selInP0: Boolean(sel && sel.rangeCount > 0 && ps[0]?.contains(sel.anchorNode)),
                    spans: [...(ps[0]?.querySelectorAll('span[style]') || [])].map(s => ({ text: s.textContent, style: s.getAttribute('style') })),
                };
            }"""
        )
        assert (
            range_audit["selInP0"]
            and "19px" in range_audit["p0Html"]
            and "Georgia" in range_audit["p0Html"]
            and "19px" not in range_audit["p1Html"]
            and any("Cụm từ cần tô" in sp["text"] for sp in range_audit["spans"])
            and all(
                "Mở đầu" not in sp["text"] and "đoạn cuối" not in sp["text"]
                for sp in range_audit["spans"]
                if "19px" in (sp.get("style") or "") or "Georgia" in (sp.get("style") or "")
            )
        ), f"TipTap range preservation failed across Font/Size Liqui Selects: {range_audit}"

        # Mobile 390px + 320px PHI1002 two tabs visible & clickable + TipTap toolbar arrow navigation & 320px clickable
        for vw, vh in ((320, 568), (390, 844)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(140)
            t1 = page.get_by_role("tab", name="Đọc & Viết theo phần")
            t2 = page.get_by_role("tab", name="Sơ đồ & Tổng điểm")
            assert t1.is_visible() and t2.is_visible(), f"PHI1002 mobile tabs not visible at {vw}px"

        page.get_by_role("button", name="In đậm").focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(60)
        assert page.evaluate("() => document.activeElement?.getAttribute('aria-label')") == "In nghiêng"
        page.get_by_role("button", name="In nghiêng").click()
        assert page.get_by_role("button", name="In nghiêng").get_attribute("aria-pressed") == "true"
        page.get_by_role("button", name="In nghiêng").click()

        page.get_by_role("tab", name="Sơ đồ & Tổng điểm").click()
        page.wait_for_timeout(200)
        page.get_by_role("tab", name="Đọc & Viết theo phần").click()
        page.wait_for_timeout(200)

        if screenshot_dir:
            page.get_by_role("button", name="Chế độ Tối").click()
            page.wait_for_timeout(140)
            page.screenshot(path=str(screenshot_dir / "task4-learn-phi-mobile-dark.png"))
            page.get_by_role("button", name="Chế độ Sáng").click()
            page.wait_for_timeout(120)

        # Cross 1023 -> 1024px breakpoint and verify exact DOM editor preserved
        page.set_viewport_size({"width": 1023, "height": 800})
        page.wait_for_timeout(140)
        page.set_viewport_size({"width": 1024, "height": 800})
        page.wait_for_timeout(140)
        page.set_viewport_size({"width": 1280, "height": 800})
        page.wait_for_timeout(160)
        same_editor_and_draft = page.evaluate(
            """() => {
                const ed = document.querySelector('[aria-label^="Bài viết phần "]');
                return {
                    sameDom: ed === window.__lqPhiEditor,
                    count: document.querySelectorAll('[aria-label^="Bài viết phần "]').length,
                    html: ed?.innerHTML || '',
                };
            }"""
        )
        assert (
            same_editor_and_draft["sameDom"]
            and same_editor_and_draft["count"] == 1
            and "Cụm từ cần tô" in same_editor_and_draft["html"]
            and "19px" in same_editor_and_draft["html"]
        ), f"Editor instance or draft lost across mobile tab & resize: {same_editor_and_draft}"

        # Reload persists draft & formatting
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(280)
        reloaded_editor_html = page.locator('[aria-label^="Bài viết phần "]').first.evaluate("el => el.innerHTML")
        assert "Cụm từ cần tô" in reloaded_editor_html and "19px" in reloaded_editor_html, (
            f"Draft/formatting lost after reload: {reloaded_editor_html}"
        )

        # 5. Viewport horizontal overflow sweep on Learn (1440, 1024, 768, 390, 320)
        overflow_report: dict[int, int] = {}
        for vw, vh in ((1440, 900), (1024, 768), (768, 1024), (390, 844), (320, 568)):
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(160)
            ov = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            assert ov <= 0, f"Learn horizontal overflow at {vw}px: +{ov}px"
            overflow_report[vw] = ov

        # 6. Locked RichEssayEditor in Chromium (PHI1002 Luyện đề submit locks toolbar + Select)
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(140)
        page.get_by_role("tab", name="Luyện đề").click()
        page.wait_for_timeout(240)
        page.get_by_role("button", name=re.compile("Bắt đầu làm đề", re.I)).click()
        page.wait_for_timeout(180)
        page.get_by_role("button", name=re.compile("^Nộp bài", re.I)).click()
        page.wait_for_timeout(180)
        locked_check = page.evaluate(
            """() => {
                const ed = document.querySelector('[aria-label^="Bài làm Câu "]');
                const fontTrigger = document.querySelector('[aria-label="Phông chữ"]');
                const sizeTrigger = document.querySelector('[aria-label="Cỡ chữ"]');
                const boldBtn = document.querySelector('[aria-label="In đậm"]');
                return {
                    ce: ed?.getAttribute('contenteditable'),
                    fontDisabled: fontTrigger?.getAttribute('aria-disabled') === 'true' || fontTrigger?.hasAttribute('data-disabled'),
                    sizeDisabled: sizeTrigger?.getAttribute('aria-disabled') === 'true' || sizeTrigger?.hasAttribute('data-disabled'),
                    boldDisabled: Boolean(boldBtn?.hasAttribute('disabled')),
                };
            }"""
        )
        assert (
            locked_check["ce"] == "false"
            and locked_check["fontDisabled"]
            and locked_check["sizeDisabled"]
            and locked_check["boldDisabled"]
        ), f"Locked RichEssayEditor did not disable controls in Chromium: {locked_check}"

        assert not console_errors, f"Console errors during learn smoke: {console_errors}"
        browser.close()

    print(
        json.dumps(
            {
                "browserVersion": browser_version,
                "drawerScrolled": scroll_metrics,
                "touchBoxes": touch_boxes,
                "tipTapRangeHtml": range_audit["p0Html"],
                "overflowPx": overflow_report,
                "lockedEditor": locked_check,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    print("LEARN_SMOKE_PASS")


def run_prod_check(url: str) -> None:
    fixture_url = urljoin(url.rstrip("/") + "/", "?liqui-fixtures=1")
    with sync_playwright() as p:
        browser = launch_chromium(p)
        browser_version = browser.version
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

        fault_page = context.new_page()
        fault_errors: list[str] = []
        fault_page.on("pageerror", lambda error: fault_errors.append(str(error)))
        learn_chunk = "**/assets/LearnPage-*.js"
        fault_page.route(learn_chunk, lambda route: route.abort("failed"))
        fault_page.goto(url, wait_until="networkidle")
        fault_page.get_by_role("tab", name="Học tập", exact=True).click()
        fault_page.get_by_role("alert").filter(has_text="Không tải được nội dung").wait_for(timeout=4000)
        assert fault_page.get_by_role("navigation", name="Điều hướng phân khu STUDYHUB").is_visible()

        fault_page.keyboard.press("Alt+f")
        fault_page.get_by_role("button", name="Về trang chủ", exact=True).click()
        fault_page.get_by_role("heading", name=re.compile("Hiểu sâu bản chất")).wait_for(timeout=4000)
        fault_page.get_by_role("tab", name="Học tập", exact=True).click()
        fault_page.unroute(learn_chunk)
        fault_page.get_by_role("button", name="Tải lại trang", exact=True).click()
        fault_page.get_by_test_id("open-reference-drawer-btn").wait_for(timeout=8000)
        assert not fault_errors, f"Rejected Learn import leaked page errors: {fault_errors}"
        browser.close()
    print("PROD_FIXTURE_GUARD_PASS")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5198")
    parser.add_argument("--mode", choices=["baseline", "fixtures", "prod-check", "shell-smoke", "dashboard-smoke", "learn-smoke"], default="fixtures")
    parser.add_argument("--dist", default="dist")
    parser.add_argument("--repeat", type=int, default=1)
    parser.add_argument("--screenshot-dir", default="")
    args = parser.parse_args()

    try:
        if args.mode == "baseline":
            res = check_baseline_benchmark(args.url, Path(args.dist))
            print(json.dumps(res, indent=2))
            return 0
        if args.mode == "prod-check":
            run_prod_check(args.url)
            return 0
        if args.mode == "shell-smoke":
            sdir = Path(args.screenshot_dir) if args.screenshot_dir else None
            run_shell_smoke(args.url, sdir)
            return 0
        if args.mode == "dashboard-smoke":
            sdir = Path(args.screenshot_dir) if args.screenshot_dir else None
            run_dashboard_smoke(args.url, sdir)
            return 0
        if args.mode == "learn-smoke":
            sdir = Path(args.screenshot_dir) if args.screenshot_dir else None
            run_learn_smoke(args.url, sdir)
            return 0
        run_fixtures_smoke(args.url, repeat=args.repeat)
        return 0
    except Exception as exc:
        print(f"SMOKE_FAIL: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

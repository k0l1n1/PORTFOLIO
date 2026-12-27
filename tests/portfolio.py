"""Run with python tests/portfolio.py after building the GitHub Pages export."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import expect, sync_playwright

out = Path("out").resolve()
assert (out / "index.html").exists(), "Build with GITHUB_PAGES=true first"
with TemporaryDirectory() as root, sync_playwright() as playwright:
    (Path(root) / "PORTFOLIO").symlink_to(out, target_is_directory=True)
    handler = partial(SimpleHTTPRequestHandler, directory=root)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    Thread(target=server.serve_forever, daemon=True).start()
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    for width, height in [(390, 844), (1366, 768), (320, 640)]:
        page = browser.new_page(viewport={"width": width, "height": height},
                                reduced_motion="reduce" if width == 320 else "no-preference")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(f"http://127.0.0.1:{server.server_port}/PORTFOLIO/")
        page.wait_for_load_state("networkidle")
        expect(page.locator(".star-field")).to_have_count(2)
        expect(page.locator(".halo-ring")).to_have_css("animation-name", "breathe")
        expect(page.locator(".marquee-track").first).to_have_css(
            "animation-name", "none" if width == 320 else "marquee")
        expect(page.locator("html")).to_have_css(
            "scroll-behavior", "auto" if width == 320 else "smooth")
        for canvas in page.locator(".star-field").all():
            initial = canvas.evaluate("c => c.toDataURL()")
            page.wait_for_timeout(250)
            assert (initial == canvas.evaluate("c => c.toDataURL()")) == (width == 320)
        assert page.evaluate("document.body.scrollWidth") <= width
        if width == 320:
            expect(page.locator(".stat-big")).to_have_text("05TH")
        if width == 320:
            expect(page.locator(".orbit")).to_have_css("animation-name", "none")
        with page.expect_download() as download:
            page.locator("a[download]").click()
        assert download.value.path().read_bytes().startswith(b"%PDF")
        assert not page.locator('a[href$="/HexGuard"]').count()
        for i in range(3):
            page.get_by_text("VIEW CASE STUDY", exact=True).nth(i).click()
            dialog = page.get_by_role("dialog")
            expect(dialog).to_be_visible()
            if i:
                dialog.get_by_role("slider").press("End")
                expect(dialog.locator("output")).to_contain_text(
                    "532 kcal" if i == 1 else "Clip triggered")
            page.keyboard.press("Escape")
            expect(dialog).to_have_count(0)
        assert not errors, errors
        print("PASS", width, flush=True)
        page.close()
    browser.close()
    server.shutdown()

"""SVG 원본으로 홈 화면과 브라우저 아이콘을 빌드한다. Playwright Chromium 필요."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "icons"


def render(page, path, width, height=None, *, size=1, background="stage", circle=False):
    height = height or width
    page.set_viewport_size({"width": width, "height": height})
    page.evaluate("""([w,h,size,bg,circle]) => {
        const svg=document.querySelector('svg');
        svg.style.width=svg.style.height=Math.min(w,h)+'px';
        svg.style.borderRadius=circle?'50%':'0';
        document.querySelector('#background').style.display=bg==='stage'?'':'none';
        document.body.style.background=bg==='stage'?'transparent':bg;
        document.querySelector('#mark').setAttribute('transform',
            'translate(256 256) scale('+size+') translate(-256 -256)');
    }""", [width, height, size, background, circle])
    page.screenshot(path=path,omit_background=True)


def build(android=None):
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        page=browser.new_page()
        page.set_content('<body style="margin:0;display:grid;place-items:center">' +
                         (ROOT/"src"/"icon.svg").read_text(encoding="utf-8") + '</body>')
        for size in (180,192,512):
            render(page, OUT/f"icon-{size}.png", size)
        render(page, OUT/"icon-maskable-512.png",512,size=.86)
        if android:
            android(page)
        browser.close()


if __name__ == "__main__":
    build()

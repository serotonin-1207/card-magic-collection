"""앱 아이콘과 안드로이드 시작 화면을 같은 SVG에서 빌드한다. Playwright Chromium 필요."""
import struct
from make_icons import ROOT, build, render

RES = ROOT / "android/app/src/main/res"
STORE = ROOT / "store"
DENSITIES = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}


def android_assets(page):
    for name, density in DENSITIES.items():
        folder = RES / f"mipmap-{name}"
        size = int(48*density)
        render(page, folder/"ic_launcher.png", size, size=.95)
        render(page, folder/"ic_launcher_round.png", size, size=.91, circle=True)
        render(page, folder/"ic_launcher_foreground.png", int(108*density),
               size=.685, background="transparent")

    # 기존 리소스의 기기별 화면 크기를 사용한다.
    for path in RES.glob("drawable*/splash.png"):
        with path.open("rb") as source:
            width, height = struct.unpack(">II", source.read(24)[16:24])
        render(page, path, width, height, size=.32, background="#0d1110")

    STORE.mkdir(exist_ok=True)
    render(page, STORE/"icon-512.png", 512)
    page.set_viewport_size({"width":1024, "height":500})
    page.evaluate("""() => {
        document.body.style.background="linear-gradient(112deg,#081c19,#0d493b)";
        document.querySelector('#background').style.display='none';
        document.querySelector('svg').style.cssText='position:absolute;right:46px;top:26px;width:448px;height:448px';
        document.body.insertAdjacentHTML('beforeend',
            '<div style="position:absolute;left:64px;top:146px;color:#f7ebca;font-family:Malgun Gothic,sans-serif">' +
            '<b style="font-size:66px">마술 모음</b>' +
            '<div style="margin-top:15px;font-size:29px;color:#ffda89">카드·화투·동전·숫자 마술 494가지</div>' +
            '<div style="margin-top:8px;font-size:27px">3D로 보고 비법까지 배웁니다</div></div>');
    }""")
    page.screenshot(path=STORE/"feature-graphic-1024x500.png")


if __name__ == "__main__":
    build(android_assets)

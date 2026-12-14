"""실행 중인 로컬 서버에서 탐색, 카드 체험, 이어 배우기와 오프라인 실행을 점검한다."""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5173/"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    context = browser.new_context()
    page = context.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.wait_for_function("document.querySelector('#hits')?.textContent == TRICKS.length")
    page.wait_for_function("!!navigator.serviceWorker.controller")
    for width in (320, 390, 700, 701, 820, 821, 940, 941, 1040, 1041, 1440):
        page.set_viewport_size({"width": width, "height": 844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width

    # 52개 앞면과 세 가지 뒷면이 누락되거나 같은 이미지가 되면 실패한다.
    assert page.evaluate("""() => {
        const artwork = Logic.fullDeck().map(id => DeckArt.face(id));
        for (const tone of ['emerald', 'ruby', 'blue']) artwork.push(DeckArt.back(tone));
        return new Set(artwork.map(c => c.toDataURL())).size === 55;
    }""")
    page.click("#filter")
    page.click('[data-level="2"]')
    page.fill("#q", "프렌치드롭")
    # 이름과 비법 원리에 등장하는 두 마술 모두 검색되어야 한다.
    assert page.is_visible('#list [data-go="t-french-drop"]')
    assert page.is_visible('#list [data-go="t-coin-through-table"]')
    page.click("#layout")
    page.click('[data-save="french-drop"]')
    page.click("#extra [data-reset]")
    page.click(".actions [data-go=lab21]")
    page.wait_for_function("Array.from(document.querySelectorAll('.pc')).every(card => !card.getAnimations().length)")
    chosen = page.locator(".pc").first.get_attribute("data-id")
    for turn in range(3):
        # 섞인 뒤에는 DOM 순서가 아닌 각 카드의 화면 위치로 열을 찾는다.
        column = page.locator(f'.pc[data-id="{chosen}"]').evaluate("""
          card => {
            const stage = card.parentElement.getBoundingClientRect();
            const rect = card.getBoundingClientRect();
            return Math.floor(3 * (rect.left + rect.width / 2 - stage.left) / stage.width);
          }
        """)
        page.click(f'.zones [data-col="{column}"]')
        if turn < 2:
            page.wait_for_function("""() => document.querySelectorAll('.pc').length &&
                [...document.querySelectorAll('.pc')].every(card => !card.getAnimations().length)""")
    page.wait_for_selector("[data-restart]")
    assert page.locator(".pc.hl .pc-front").evaluate("el => getComputedStyle(el).backgroundImage.startsWith('url(')")
    assert page.get_attribute(".pc.hl", "data-id") == chosen

    page.click("[data-go=learn-twenty-one]")
    page.click('.dots [data-step="1"]')
    page.click("#nav [data-go=me]")
    context.set_offline(True)
    page.reload()
    page.wait_for_selector('[data-save="french-drop"][aria-pressed=true]')
    page.click(".resume")
    assert page.is_visible('.dots [data-step="1"][aria-current=true]')
    page.click('.tabs [data-tab="show"]')
    page.locator("#seek").fill("4")
    assert page.inner_text("#count") == "장면 4/7"
    assert not errors, errors
    # 공연을 전환해도 선택한 장면이 유지된다. 해설에서 마지막 동작과 시작 지점을 오간다.
    page.wait_for_selector('#st.in-3d canvas')
    page.click('[data-mode="flat"]')
    assert page.locator('#st canvas').count() == 0
    page.click('[data-mode="live"]')
    page.wait_for_selector('#st.in-3d canvas')
    assert page.inner_text("#count") == "장면 4/7"
    page.click('.orbit-link')
    page.wait_for_function("!!document.querySelector('#gl')?.scene")
    assert page.inner_text('.study-tip span') == '세 줄을 모았다가 한 장만 공개'
    end = page.get_attribute('#seek','max')
    page.locator('#seek').fill(end)
    assert page.evaluate("document.querySelector('#gl').scene.position.index") == int(end)
    page.click('[data-zoom="1"]')
    assert page.inner_text('[data-zoom="0"]') == "125%"
    page.click('[data-view="top"]')
    page.locator('#seek').fill('0')
    assert page.evaluate("document.querySelector('#gl').scene.position.index") == 0
    page.click('#again')
    assert not errors, errors
    # 기존 저장 형식의 최근 기록과 최고 단계를 새 이어 배우기에서 재사용한다.
    context.set_offline(False)
    page.evaluate("""() => {
        const days = [1, 0].map(offset => {
            const d = new Date();
            d.setDate(d.getDate() - offset);
            return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
        });
        localStorage.setItem('card-magic-v1', JSON.stringify({
            seen: {'twenty-one': 3}, recent: ['twenty-one'], fav: ['four-aces'],
            prac: {'twenty-one': [true, false, false]}, days, slow: true
        }));
    }""")
    page.goto(url + "#me")
    page.reload()
    page.wait_for_selector(".stats")
    assert "2일" in page.inner_text(".stats")
    assert page.is_visible('[data-save="four-aces"][aria-pressed=true]')
    page.click(".resume")
    assert page.is_visible('.dots [data-step="2"][aria-current=true]')
    assert page.get_attribute("#speed", "aria-pressed") == "true"
    progress = page.inner_text("#prog")
    page.click('.dots [data-step="0"]')
    assert page.inner_text("#prog") == progress
    page.click('#nav [data-go="me"]')
    page.click(".resume")
    assert page.is_visible('.dots [data-step="0"][aria-current=true]')
    page.locator(".dots button").last.click()
    page.click('.tabs [data-tab="practice"]')
    assert page.is_checked("#pr-0")
    page.check("#pr-1")
    page.check("#pr-2")
    assert page.inner_text("#prog") == "진도 100%"
    page.click('#nav [data-go="me"]')
    assert "끝까지 익힌 마술" in page.inner_text("#view")
    page.click('#nav [data-go="picks"]')
    assert page.locator(".collection").count() == 5
    page.click("#pause-daily")
    page.locator("[data-expand]").first.click()
    assert page.locator("[data-expand]").first.get_attribute("aria-expanded") == "true"
    assert not errors, errors
    browser.close()
    print("브라우저 동작 확인 완료")

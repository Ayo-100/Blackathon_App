import asyncio
import re
from playwright.async_api import async_playwright
from bs4 import BeautifulSoup


def scrape_events(city: str = "pa--philadelphia", max_events: int = 10) -> list[dict]:
    """Sync wrapper — runs the async scraper in its own thread/event loop (Windows-safe)."""
    loop = asyncio.new_event_loop()
    try:
        return loop.run_until_complete(_scrape_events(city, max_events))
    finally:
        loop.close()


NOISE_EXACT = {"almost full", "going fast", "sales end soon", "promoted", "save this event", "share this event"}


def clean_parts(parts: list[str]) -> list[str]:
    out = []
    for p in parts:
        pl = p.lower()
        if any(pl.startswith(n) for n in NOISE_EXACT):
            continue
        if "followers" in pl:
            continue
        out.append(p)
    return out


def parse_date_chunk(chunk: str) -> tuple[str, str]:
    """Returns (date, time) from a chunk like 'Tomorrow · 7:30 PM + 3 more'"""
    time_match = re.search(r"(\d{1,2}:\d{2}\s*[AP]M)", chunk)
    time_str = time_match.group(1) if time_match else ""
    date_part = re.split(r"[·•\·]", chunk)[0].strip()
    date_part = re.sub(r"\s*\+\s*\d+\s*more.*", "", date_part).strip()
    return date_part, time_str


async def _scrape_events(city: str = "pa--philadelphia", max_events: int = 10) -> list[dict]:
    """
    Scrape events from Eventbrite for a given city.
    city format: 'ca--san-francisco', 'ny--new-york', 'il--chicago'
    """
    url = f"https://www.eventbrite.com/d/{city}/events/"
    events = []

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
        )
        await page.goto(url, wait_until="domcontentloaded", timeout=30000)
        await page.wait_for_timeout(4000)
        html = await page.content()
        await browser.close()

    soup = BeautifulSoup(html, "html.parser")
    links = soup.select('a[href*="eventbrite.com/e/"]')

    seen_hrefs = set()
    for link in links:
        if len(events) >= max_events:
            break

        href = link.get("href", "")
        title = link.get_text(strip=True)

        if not title or href in seen_hrefs:
            continue
        seen_hrefs.add(href)

        # Walk up to find the container with full event info
        parent = link.parent
        for _ in range(4):
            if parent and parent.parent:
                parent = parent.parent

        parent_text = parent.get_text(separator=" | ", strip=True) if parent else ""

        # Split into parts and remove the title
        raw_parts = [p.strip() for p in parent_text.split("|") if p.strip()]
        parts = clean_parts(raw_parts)

        # Remove the title entry from parts
        parts = [p for p in parts if p != title and not p.startswith(title[:20])]

        date, time_str, location, price = "TBD", "", "TBD", ""

        if len(parts) >= 1:
            date, time_str = parse_date_chunk(parts[0])
        if len(parts) >= 2:
            location = parts[1]
        if len(parts) >= 3:
            price = parts[2]

        if not location or location == "TBD":
            continue

        events.append({
            "title": title,
            "description": "",
            "date": date,
            "time": time_str,
            "location": location,
            "price": price,
            "category": "General",
            "tags": [],
            "image_url": None,
            "event_url": href,
            "attendee_count": 0,
        })

    return events


if __name__ == "__main__":
    results = scrape_events("pa--philadelphia", max_events=10)
    print(f"Found {len(results)} events:\n")
    for e in results:
        print(f"  {e['title']}")
        print(f"  {e['date']} {e['time']} | {e['location']} | {e['price']}")
        print()

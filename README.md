# ተዋሕዶ · Tewahedo

[Open the website](https://fraol-m.github.io/tewahedo/) · [Browse the saints](https://fraol-m.github.io/tewahedo/saints.html) · [Meet the team](https://fraol-m.github.io/tewahedo/about.html)

Tewahedo is a bilingual guide to Ethiopian Orthodox prayers, commemorations and church history. The site opens in Amharic. Choose English in the header to switch languages.

![Tewahedo home page in Amharic](preview/home.png)

## Explore the site

- **Library** — Open Weddase Mariam by weekday, daily prayers, the Divine Liturgy and the Senkessar. Select a cover to read in the embedded viewer and switch editions or months. The texts load from the original sites and require connectivity. Embedded PDFs require browser PDF support. Save favourites in your browser.
- **Ethiopian calendar** — Convert a Gregorian date, browse monthly commemorations and view credited artwork. The 30-day cycle applies to the twelve regular months. Pagume is handled separately.
- **Saints** — Search by name or day number. Try [day 23, Saint George](https://fraol-m.github.io/tewahedo/index.html?day=23#calendar).
- **History** — Read introductions to Ethiopian Christianity, Oriental Orthodoxy and the Divine Liturgy.
- **Contact** — Prepare a message to copy or open in an email app. The project has no public inbox.

![Calendar showing day 23 and the Saint George diptych](preview/calendar.png)

## Run locally

Clone the repository, enter the project directory and start a local server.

```sh
git clone https://github.com/Fraol-M/tewahedo.git
cd tewahedo
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). The site uses HTML, CSS and JavaScript without a build step. GitHub Pages serves the root of the main branch.

## Team and credits

Obse Bacha, Ruhama Ayele and Afomiya Twedros · Nativity Girls’ School, Addis Ababa

This independent school project draws on parish calendars and educational resources linked in the site. It is not an official Church publication. OpenAI Codex assisted with research, implementation, testing and documentation.

- [Artwork credits and individual licences](assets/saints/ATTRIBUTION.md), including the Walters Art Museum photograph of the Ethiopian diptych shown above (CC BY-SA 3.0).
- [School emblem source](https://www.ethio.me/pages/NativityGirlsSchool/photos)
- [CommunityPro theme credit](CommunityPro-LICENSE.txt)
- Google Fonts provides Noto Sans Ethiopic, DM Sans and Playfair Display.


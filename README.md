# midirecorder.sykero.fi

The website of [MIDI Recorder](https://midirecorder.sykero.fi): landing page, blog and user guide. A small Python generator (`sitegen/`) builds static files into `_site/`; GitHub Actions publishes them to GitHub Pages from `master`.

## Everyday use

Needs [uv](https://docs.astral.sh/uv/).

```bash
make site    # build into _site/
make check   # no third-party requests, no broken links, tests
make serve   # preview at http://localhost:8000/
```

| To change | Edit |
|---|---|
| Landing page text, links, menus | `content/en/site.yaml` |
| A blog post | new file `content/en/blog/YYYY-MM-DD-slug.md` (copy the front matter of an existing one) |
| The user guide | `content/en/docs/*.md`; a new page also goes into `nav` in `zensical.toml` |
| Privacy and support pages | `content/en/pages/*.md` |
| An address that moved | `data/redirects.yaml` |
| Images in posts | `media/`, referred to as `/media/...` |
| Link-preview image and touch icon | `make og` after changing the headline or illustration |
| Look | `assets/css/site.css`; the guide repeats the colours in `theme/assets/docs.css` |

A YouTube address alone on its own line becomes a click-to-play video. Run `make thumbs` once after adding one.

**Another language:** add `content/fi/site.yaml` with the translated keys and it is built under `/fi/`. Guide pages in `content/fi/docs/` replace the English ones one by one; anything missing stays in English.

**Visitor statistics:** the Google Analytics measurement ID is `analytics.id` in `site.yaml`. Visitors in the EU/EEA, the UK and Switzerland are asked first, and nothing is loaded from Google before they accept; elsewhere it loads straight away. The region comes from the browser's time zone (`assets/js/analytics.js`). If the ID is empty, there is no script and no banner.

## First publication

1. Create the public repository `Sykero-Software/midirecorder-website` and push `master`.
2. Settings → Pages → Source: **GitHub Actions**.
3. DNS for `sykero.fi`: `CNAME` record `midirecorder` → `sykero-software.github.io`.
4. Settings → Pages → Custom domain: `midirecorder.sykero.fi`. Once the certificate is ready, tick **Enforce HTTPS**.
5. Actions → Website → **Run workflow**, if the first push ran before Pages was enabled.
6. After the site is live:
   - App Store: change `IOS_SUPPORT_URL` in the app repository's `scripts/description_lib.py` (and add `marketing_url.txt`), then the next `make ios-submit LISTING=1` uploads them.
   - Google Play: Play Console → Store settings → contact details → website. The release pipeline does not manage this field.

## Licence

The generator, templates and docs theme are derived from the [AndBible](https://github.com/AndBible/and-bible) website and are licensed under the GNU GPL v3 (`LICENSE`). The texts, the MIDI Recorder name, the icon, the screenshots and the illustrations are © Sykerö Software, all rights reserved. Fonts: Inter and Outfit, SIL Open Font License 1.1.

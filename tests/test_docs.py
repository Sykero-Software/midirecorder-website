import re
import tomllib
from pathlib import Path

import pytest

from sitegen import paths
from sitegen.docs import build_docs, published_pages, stage


def test_nav_whitelist_covers_every_docs_page():
    pages = set(published_pages(paths.WEBSITE / "zensical.toml"))
    on_disk = {p.name for p in (paths.CONTENT / "en" / "docs").glob("*.md")}
    on_disk |= {p.relative_to(paths.CONTENT / "en" / "docs").as_posix()
                for p in (paths.CONTENT / "en" / "docs").glob("*/*.md")}
    assert on_disk - pages == set(), "add new docs pages to zensical.toml nav"
    assert pages - on_disk == set(), "nav names a page that does not exist"


def _media(tmp_path, *ids):
    """A media dir holding a thumbnail for each video id."""
    media = tmp_path / "media"
    (media / "videos").mkdir(parents=True, exist_ok=True)
    for vid in ids:
        (media / "videos" / f"{vid}.webp").write_bytes(b"x")
    return media


def _one_page(tmp_path, text):
    content = tmp_path / "content"
    (content / "en" / "docs").mkdir(parents=True, exist_ok=True)
    (content / "en" / "docs" / "a.md").write_text(text)
    return content


def test_stage_fails_on_a_missing_embed_thumbnail(tmp_path):
    content = _one_page(tmp_path, "# A\n\nhttps://youtu.be/missingVID1\n")
    with pytest.raises(ValueError, match=r"a\.md.*missingVID1"):
        stage(content, "en", tmp_path / "stage", ["a.md"], media_dir=_media(tmp_path))


def test_build_docs_produces_directory_urls(tmp_path):
    out = tmp_path / "out"
    build_docs(paths.CONTENT, out)
    assert (out / "docs" / "index.html").is_file()
    assert (out / "docs" / "getting_started" / "index.html").is_file()


@pytest.fixture(scope="module")
def built_docs(tmp_path_factory):
    out = tmp_path_factory.mktemp("docs-out")
    build_docs(paths.CONTENT, out)
    return out


def test_docs_pages_apply_the_site_theme_before_first_paint(built_docs):
    html = (built_docs / "docs" / "recording" / "index.html").read_text()
    head = html[:html.index("</head>")]
    assert "docs-theme.js" in head
    assert (built_docs / "docs" / "assets" / "docs-theme.js").is_file()
    assert "midirecorder-theme" in (built_docs / "docs" / "assets" / "docs-theme.js").read_text()




def test_docs_theme_defines_every_token_the_embeds_use():
    css = (paths.WEBSITE / "theme" / "assets" / "docs.css").read_text()
    used = set(re.findall(r"var\(--([\w-]+)\)", (paths.ASSETS / "css" / "embeds.css").read_text()))
    assert used == {"radius", "video-bg", "video-fg"}
    block = re.search(r'\[data-md-color-scheme="default"\],\s*\[data-md-color-scheme="slate"\]\s*\{([^}]*)\}', css)
    assert block, "tokens must be defined for both colour schemes"
    for token in used:
        assert f"--{token}:" in block.group(1)


def test_language_config_applies_every_override():
    config = tomllib.loads(_config())
    assert config["project"]["docs_dir"] == "docs" and config["project"]["site_dir"] == "site"
    assert config["project"]["site_url"] == "https://midirecorder.sykero.fi/docs/"
    assert config["project"]["theme"]["language"] == "en"
    assert config["project"]["extra"]["site"]["brand"] == "MIDI Recorder"


def test_language_config_carries_asset_hashes_for_the_theme():
    from sitegen.home import asset_hashes
    assets = tomllib.loads(_config())["project"]["extra"]["assets"]
    assert {k: assets[k] for k in ("embeds_css", "lite_yt_js", "analytics_js")} == {
        "embeds_css": asset_hashes()["css/embeds.css"], "lite_yt_js": asset_hashes()["js/lite-yt.js"],
        "analytics_js": asset_hashes()["js/analytics.js"]}
    assert re.fullmatch(r"[0-9a-f]{8}", assets["docs_css"])


@pytest.mark.parametrize("drop, missing", [
    ("docs_dir", "docs_dir"), ("site_dir", "site_dir"), ("site_url", "site_url"),
    ("[project.theme]", r"\[project\.theme\]"), ("[project.extra]", r"\[project\.extra\]"),
])
def test_language_config_fails_when_an_override_cannot_be_applied(drop, missing):
    base = (paths.WEBSITE / "zensical.toml").read_text()
    broken = "\n".join(line for line in base.splitlines() if not line.strip().startswith(drop))
    with pytest.raises(ValueError, match=missing):
        _config(broken)


def test_docs_pages_load_embed_assets_with_content_hashes(built_docs):
    from sitegen.i18n import strings
    from sitegen.home import asset_hashes
    html = (built_docs / "docs" / "recording" / "index.html").read_text()
    assert f'/assets/css/embeds.css?v={asset_hashes()["css/embeds.css"]}"' in html
    assert f'/assets/js/lite-yt.js?v={asset_hashes()["js/lite-yt.js"]}"' in html
    site_id = strings(paths.CONTENT, "en")["analytics"]["id"]  # no measurement ID: no analytics script at all
    assert (f'/assets/js/analytics.js?v={asset_hashes()["js/analytics.js"]}"' in html) is bool(site_id)




def _config(base=None):
    from sitegen.docs import _language_config
    from sitegen.i18n import strings
    config_dir = paths.BUILD / "en"
    return _language_config(base if base is not None else (paths.WEBSITE / "zensical.toml").read_text(), "en",
                            config_dir / "docs", config_dir / "site", strings(paths.CONTENT, "en"))


def test_stage_falls_back_to_english_per_page(tmp_path):
    content = _one_page(tmp_path, "# A\n\nEnglish\n")
    (content / "en" / "docs" / "b.md").write_text("# B\n\nEnglish\n")
    (content / "fi" / "docs").mkdir(parents=True)
    (content / "fi" / "docs" / "a.md").write_text("# A\n\nSuomi\n")
    stage(content, "fi", tmp_path / "stage", ["a.md", "b.md"], media_dir=_media(tmp_path))
    assert "Suomi" in (tmp_path / "stage" / "a.md").read_text()
    assert "English" in (tmp_path / "stage" / "b.md").read_text()


def test_docs_header_matches_the_landing_topbar(built_docs):
    from sitegen.i18n import strings
    html = (built_docs / "docs" / "recording" / "index.html").read_text()
    header = html[html.index("<header"):html.index("</header>")]
    assert re.search(r'class="mr-brand" href="/"[^>]*>.*?<span>MIDI Recorder</span>', header, re.S)
    links = re.findall(r'<a href="([^"]+)">([^<]+)</a>', header[header.index('class="mr-nav"'):])
    assert links == [(n["url"].format(prefix=""), n["label"]) for n in strings(paths.CONTENT, "en")["nav"]["links"]]
    assert "data-theme-toggle" in header and 'data-md-component="search"' in header

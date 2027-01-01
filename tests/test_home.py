import pytest
import yaml

from sitegen import paths
from sitegen.build import build


def _site(tmp_path, monkeypatch, **changes):
    site = yaml.safe_load((paths.CONTENT / "en" / "site.yaml").read_text())
    site.update(changes)
    content = tmp_path / "content"
    (content / "en").mkdir(parents=True)
    (content / "en" / "site.yaml").write_text(yaml.safe_dump(site, allow_unicode=True))
    monkeypatch.setattr(paths, "MEDIA", tmp_path / "media")
    return content


def test_landing_page_has_the_headline_stores_and_guide_links(tmp_path, monkeypatch):
    out = tmp_path / "out"
    build(_site(tmp_path, monkeypatch), out, tmp_path / "data", docs=False)
    html = (out / "index.html").read_text()
    assert "<h1>Play.<br>It’s recorded.</h1>" in html
    assert html.count("play.google.com/store/apps/details?id=fi.sykero.midirecorder") == 2
    assert html.count("apps.apple.com/") == 2
    assert 'href="/docs/improvising/"' in html and 'class="strip"' in html
    assert 'id="blog"' not in html  # no posts: no empty blog section
    assert (out / "CNAME").read_text() == "midirecorder.sykero.fi\n"


@pytest.mark.parametrize("ga", ["", "G-TEST123"])
def test_analytics_script_only_with_a_measurement_id(tmp_path, monkeypatch, ga):
    out = tmp_path / "out"
    build(_site(tmp_path, monkeypatch, analytics={"id": ga}), out, tmp_path / "data", docs=False)
    html = (out / "index.html").read_text()
    assert ("js/analytics.js" in html) is bool(ga) and ('data-id="G-TEST123"' in html) is bool(ga)
    assert "googletagmanager" not in html  # only the script itself adds it


def test_second_language_gets_its_own_prefix_and_english_fallback(tmp_path, monkeypatch):
    content = _site(tmp_path, monkeypatch)
    (content / "fi").mkdir()
    (content / "fi" / "site.yaml").write_text("uses:\n  title: Mitä soitat?\n")
    out = tmp_path / "out"
    build(content, out, tmp_path / "data", docs=False)
    html = (out / "fi" / "index.html").read_text()
    assert '<html lang="fi">' in html and "Mitä soitat?" in html and "Everything it does" in html
    assert 'href="/fi/docs/improvising/"' in html


def test_keyboard_script_finds_every_key_it_plays():
    import re

    from sitegen import keyboard
    drawing = keyboard.strip()
    notes = {int(n) for n in re.findall(r'data-m="(\d+)"', drawing)}
    assert notes == set(range(36, 97)), "five octaves without gaps"
    script = (paths.ASSETS / "js" / "keyboard.js").read_text()
    bars = re.findall(r'\["[^"]+"((?:, \d+){5})\]', script)
    assert len(bars) == 19  # Prelude in C major, bars 1 to 19
    assert {int(n) for bar in bars for n in bar.split(", ")[1:]} <= notes
    assert keyboard.strip().count('class="white on"') == 3  # the still picture shows a chord

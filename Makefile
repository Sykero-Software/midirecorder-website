.PHONY: site check serve thumbs og

# Build into _site/, then check it. CI runs both.
site:
	uv run python -m sitegen.build

check:
	uv run python -m sitegen.check
	uv run pytest -q

# Preview the built site at http://localhost:8000/
serve:
	cd _site && python3 -m http.server 8000

# Fetch missing local thumbnails of the YouTube videos embedded in posts and docs
thumbs:
	uv run python -m sitegen.thumbnails $(THUMBS_ARGS)

# Redraw the link-preview card and the icons (after changing the headline, palette or illustration)
og:
	uv run python -m sitegen.ogimage

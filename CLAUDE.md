# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal study notes on handloom sarees (Andhra Pradesh focus) for the Apoorva Handlooms shop launch (sibling repo `~/Documents/apoorva-handlooms`). Not an application; no tests or linter.

## Commands

- Build: `python3 scripts/build_site.py` (writes gitignored `site/`)
- Build and serve on localhost:8000: `python3 scripts/build_site.py --serve`
- Deploy: merge to `main`; `.github/workflows/pages.yml` publishes. PRs run `ci.yml` (build check).

## Architecture

- `topics/NN-name.md`: one file per topic; the numeric prefix sets tab order and is stripped from the tab title.
- `scripts/build_site.py` copies `site_src/` and `topics/` into `site/` and writes `manifest.json`; `site_src/app.js` renders one tab per manifest entry with marked (cdnjs, no bundler).
- Claims from retailer blogs are marked "verify" until confirmed by weavers.

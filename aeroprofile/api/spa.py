"""Which file of the built frontend answers a given path.

The frontend is a single-page app, so any unknown path gets ``index.html``
and the browser's router takes over. Three refinements:

* a directory that holds its own ``index.html`` is served with it. The
  portfolio build writes one per page and language, with the page's whole
  text and its own title, description and image (``closeBundle`` in
  ``frontend/vite.config.ts``): search engines, AI assistants and link
  previews mostly read the HTML without running the page's code;
* the portfolio build knows all its addresses and says so with a
  ``404.html``: there, an unknown path gets that page and a real 404. The CdA
  app has none and keeps answering with ``index.html``;
* a path that points outside the build directory (``..`` segments) is never
  followed.
"""

from __future__ import annotations

from pathlib import Path


def resolve_frontend_file(dist: Path, full_path: str) -> Path:
    """Return the file of ``dist`` to send for the request path ``full_path``."""
    return _existing_file(dist, full_path) or dist.resolve() / "index.html"


def is_portfolio(dist: Path) -> bool:
    """Whether ``dist`` is the portfolio build (and not the CdA app's)."""
    return (dist / "404.html").is_file()


def resolve_portfolio_page(dist: Path, full_path: str) -> tuple[Path, int]:
    """Same for the portfolio build, with the status code: 200, or 404 with
    the "not found" page in the language of the address."""
    found = _existing_file(dist, full_path)
    if found is not None:
        return found, 200
    english = full_path.strip("/").split("/", 1)[0] == "en"
    return dist.resolve() / ("en/404.html" if english else "404.html"), 404


def _existing_file(dist: Path, full_path: str) -> Path | None:
    root = dist.resolve()
    try:
        target = (root / full_path).resolve()
    except (OSError, ValueError):
        return None
    if target != root and root not in target.parents:
        return None
    if target.is_file():
        return target
    if target.is_dir() and (target / "index.html").is_file():
        return target / "index.html"
    return None

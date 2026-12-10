"""Which file of the built frontend answers a given path.

The frontend is a single-page app, so any unknown path gets ``index.html``
and the browser's router takes over. Two refinements:

* a directory that holds its own ``index.html`` is served with it. The
  portfolio build writes one per project (``projets/<slug>/index.html``, see
  ``frontend/vite.config.ts``) so that a shared project link shows the
  project's own title, description and image: the crawlers that build link
  previews read the HTML and never run the page's code;
* a path that points outside the build directory (``..`` segments) is never
  followed.
"""

from __future__ import annotations

from pathlib import Path


def resolve_frontend_file(dist: Path, full_path: str) -> Path:
    """Return the file of ``dist`` to send for the request path ``full_path``."""
    root = dist.resolve()
    index = root / "index.html"
    try:
        target = (root / full_path).resolve()
    except (OSError, ValueError):
        return index
    if target != root and root not in target.parents:
        return index
    if target.is_file():
        return target
    if target.is_dir() and (target / "index.html").is_file():
        return target / "index.html"
    return index

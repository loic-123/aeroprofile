"""Former addresses of the portfolio's pages.

Each page has one address per language: ``/projets/agent`` in French,
``/en/projects/agent`` in English. Links shared before that keep working:

* the English aliases without the prefix (``/projects/agent``, ``/about``);
* ``?lang=en`` and ``?lang=fr``, which used to choose the language;
* the CdA app's pages, from the time it shared the portfolio's domain.

Only used by the portfolio build: the CdA app never calls this module.
"""

from __future__ import annotations

from urllib.parse import parse_qsl, urlencode

APP_URL = "https://app.aeroprofile.cc"
_APP_SECTIONS = frozenset({"methods", "history", "intervals", "blog"})

# French segment -> English segment (mirrors routes.ts in the frontend).
_SECTIONS = {"projets": "projects", "parcours": "journey", "a-propos": "about"}
_SUB_PAGES = {"memoire": "memory"}
_TO_EN = {**_SECTIONS, **_SUB_PAGES}
_TO_FR = {en: fr for fr, en in _TO_EN.items()}


def portfolio_redirect(path: str, query: str = "") -> str | None:
    """Where a former address now lives, or None when ``path`` is current.

    ``path`` is the request path, ``query`` the raw query string without "?".
    Other query parameters (campaign tags) are kept.
    """
    segments = [s for s in path.split("/") if s]
    if segments and segments[0] in _APP_SECTIONS:
        return f"{APP_URL}/{'/'.join(segments)}" + (f"?{query}" if query else "")

    prefixed = segments[:1] == ["en"]
    page = segments[1:] if prefixed else segments
    # Files, the API and unknown addresses are none of this module's business.
    if page and page[0] not in _SECTIONS and page[0] not in _TO_FR:
        return None

    params = parse_qsl(query, keep_blank_values=True)
    asked = next((v for k, v in params if k == "lang" and v in ("fr", "en")), None)
    alias = not prefixed and bool(page) and page[0] in _SECTIONS.values()
    if asked is None and not alias:
        return None

    lang = asked or "en"
    words = _TO_EN if lang == "en" else _TO_FR
    # Only the section and the sub-page are translated, never a project's slug.
    translated = [words.get(s, s) if i != 1 else s for i, s in enumerate(page)]
    target = "/" + "/".join((["en"] if lang == "en" else []) + translated)
    rest = urlencode([(k, v) for k, v in params if k != "lang"])
    return target + (f"?{rest}" if rest else "")

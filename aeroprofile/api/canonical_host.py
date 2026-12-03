"""Canonical host of the portfolio.

The portfolio used to live on aeroprofile.cc and now lives on
loicbouxirot.com. The old address, and the www variant of both, answer with
a permanent redirect to the same path on the new one, so links shared before
the move keep working.

Only the portfolio container ever receives these hosts: the CdA app is served
on app.aeroprofile.cc, which is deliberately not listed, so it is never
redirected. The legacy CdA paths that used to sit under aeroprofile.cc
(/methods, /history, ...) are sent to app.aeroprofile.cc by Traefik before a
request reaches this code.
"""

from __future__ import annotations

PORTFOLIO_HOST = "loicbouxirot.com"

_ALIASES = frozenset(
    {
        "aeroprofile.cc",
        "www.aeroprofile.cc",
        "www.loicbouxirot.com",
    }
)


def redirect_target(host: str | None, path: str, query: str = "") -> str | None:
    """URL to redirect to, or None when the request is already on a host
    that should be served as is.

    `host` is the raw Host header (it may carry a port and any casing),
    `path` the request path and `query` the raw query string without "?".
    """
    name = (host or "").split(":", 1)[0].strip().lower().rstrip(".")
    if name not in _ALIASES:
        return None
    if not path.startswith("/"):
        path = "/" + path
    url = f"https://{PORTFOLIO_HOST}{path}"
    return f"{url}?{query}" if query else url

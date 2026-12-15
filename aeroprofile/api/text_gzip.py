"""Gzip for text only.

Images and videos are already compressed, and compressing the partial answers
a video player asks for would break them: those paths go through untouched.
"""

from __future__ import annotations

from pathlib import PurePosixPath

from starlette.middleware.gzip import GZipMiddleware
from starlette.types import ASGIApp, Receive, Scope, Send

# "" is a page: its address has no extension.
_TEXT = frozenset({"", ".html", ".js", ".css", ".svg", ".txt", ".xml", ".json", ".webmanifest"})


class TextGZipMiddleware:
    def __init__(self, app: ASGIApp) -> None:
        self.app = app
        self.gzip = GZipMiddleware(app, minimum_size=1024, compresslevel=6)

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        is_text = scope["type"] == "http" and PurePosixPath(scope["path"]).suffix.lower() in _TEXT
        await (self.gzip if is_text else self.app)(scope, receive, send)

"""Former addresses of the portfolio lead to the current ones; the rest is left alone."""

import pytest

from aeroprofile.api.portfolio_routes import portfolio_redirect


@pytest.mark.parametrize(
    ("path", "query", "target"),
    [
        ("/projects", "", "/en/projects"),
        ("/projects/agent", "", "/en/projects/agent"),
        ("/projects/mcp/memory", "", "/en/projects/mcp/memory"),
        ("/journey/safran", "", "/en/journey/safran"),
        ("/about/", "", "/en/about"),
        ("/", "lang=en", "/en"),
        ("/", "lang=fr", "/"),
        ("/projets/mcp/memoire", "lang=en", "/en/projects/mcp/memory"),
        ("/en/projects/mcp/memory", "lang=fr", "/projets/mcp/memoire"),
        ("/parcours", "utm_source=cv&lang=en", "/en/journey?utm_source=cv"),
        ("/projects/agent", "utm_source=cv", "/en/projects/agent?utm_source=cv"),
        ("/blog/chung", "a=1", "https://app.aeroprofile.cc/blog/chung?a=1"),
    ],
)
def test_former_addresses(path, query, target):
    assert portfolio_redirect(path, query) == target
    if target.startswith("/"):
        new_path, _, new_query = target.partition("?")
        assert portfolio_redirect(new_path, new_query) is None  # no loop


@pytest.mark.parametrize(
    ("path", "query"),
    [
        ("/", ""),
        ("/", "utm_source=linkedin"),
        ("/", "lang=de"),
        ("/en", ""),
        ("/projets/agent", ""),
        ("/en/projects/agent", ""),
        ("/portfolio/shot-agent.webp", "lang=en"),
        ("/sitemap.xml", ""),
        ("/nimporte", "lang=en"),
        ("//evil.example", "lang=en"),
    ],
)
def test_current_addresses_are_served_as_is(path, query):
    assert portfolio_redirect(path, query) is None

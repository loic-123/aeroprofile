"""The portfolio's old addresses redirect to loicbouxirot.com; nothing else does."""

import pytest

from aeroprofile.api.canonical_host import redirect_target


@pytest.mark.parametrize(
    "host",
    ["aeroprofile.cc", "www.aeroprofile.cc", "www.loicbouxirot.com", "AeroProfile.CC", "aeroprofile.cc:443"],
)
def test_old_addresses_redirect_to_the_new_domain(host):
    assert redirect_target(host, "/") == "https://loicbouxirot.com/"


def test_path_and_query_are_kept():
    assert (
        redirect_target("aeroprofile.cc", "/projets/dropwise", "utm_source=cv")
        == "https://loicbouxirot.com/projets/dropwise?utm_source=cv"
    )


@pytest.mark.parametrize(
    "host",
    [
        "loicbouxirot.com",  # already canonical
        "app.aeroprofile.cc",  # the CdA app must never be redirected
        "dashboard.aeroprofile.cc",
        "127.0.0.1:8001",  # deploy healthcheck
        "localhost",
        "",
        None,
    ],
)
def test_other_hosts_are_served_as_is(host):
    assert redirect_target(host, "/api/health") is None

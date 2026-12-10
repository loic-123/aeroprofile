"""Which built file answers a path: real files, per-project documents, the SPA index."""

import pytest

from aeroprofile.api.spa import resolve_frontend_file


@pytest.fixture
def dist(tmp_path):
    root = tmp_path / "dist"
    (root / "projets" / "agent").mkdir(parents=True)
    (root / "portfolio").mkdir()
    (root / "index.html").write_text("home")
    (root / "robots.txt").write_text("robots")
    (root / "projets" / "agent" / "index.html").write_text("agent")
    (root / "portfolio" / "shot.webp").write_text("image")
    (tmp_path / "secret.txt").write_text("outside the build")
    return root


def test_a_real_file_is_served(dist):
    assert resolve_frontend_file(dist, "robots.txt") == dist.resolve() / "robots.txt"
    assert resolve_frontend_file(dist, "portfolio/shot.webp").read_text() == "image"


@pytest.mark.parametrize("path", ["projets/agent", "projets/agent/"])
def test_a_project_page_gets_its_own_document(dist, path):
    assert resolve_frontend_file(dist, path).read_text() == "agent"


@pytest.mark.parametrize("path", ["", "parcours", "projets", "projets/unknown", "portfolio", "portfolio/missing.webp"])
def test_anything_else_is_the_spa_index(dist, path):
    assert resolve_frontend_file(dist, path).read_text() == "home"


@pytest.mark.parametrize(
    "path",
    ["../secret.txt", "projets/../../secret.txt", "portfolio/../../secret.txt", "..", "../"],
)
def test_paths_never_leave_the_build_directory(dist, path):
    assert resolve_frontend_file(dist, path).read_text() == "home"


def test_an_absolute_path_is_not_followed(dist, tmp_path):
    assert resolve_frontend_file(dist, str(tmp_path / "secret.txt")).read_text() == "home"

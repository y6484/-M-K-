"""Anime Révolution: FastAPI backend and static website served together on Vercel."""
from pathlib import Path

from fastapi import HTTPException
from fastapi.responses import FileResponse

from server.main import app

SITE_ROOT = Path(__file__).resolve().parent
PUBLIC_EXTENSIONS = {
    ".html", ".css", ".js", ".json", ".svg", ".png", ".jpg",
    ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2",
}


def public_file(relative_path: str) -> FileResponse:
    candidate = (SITE_ROOT / relative_path).resolve()
    if not candidate.is_relative_to(SITE_ROOT):
        raise HTTPException(status_code=404, detail="Not found")
    if any(part.startswith(".") or part in {"server", "api"} for part in Path(relative_path).parts):
        raise HTTPException(status_code=404, detail="Not found")
    if candidate.suffix.lower() not in PUBLIC_EXTENSIONS or not candidate.is_file():
        raise HTTPException(status_code=404, detail="Not found")
    return FileResponse(candidate)


@app.get("/", include_in_schema=False)
def homepage():
    return public_file("index.html")


@app.get("/{file_path:path}", include_in_schema=False)
def website_assets(file_path: str):
    return public_file(file_path)

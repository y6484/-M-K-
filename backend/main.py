import os
import sqlite3
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, HttpUrl

APP_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("DATABASE_PATH", str(APP_DIR / "episodes.db")))
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app = FastAPI(title="Anime Révolution API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in ALLOWED_ORIGINS if origin.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


def connect():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    db.execute("""
        CREATE TABLE IF NOT EXISTS episodes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            anime_id INTEGER NOT NULL,
            season INTEGER NOT NULL DEFAULT 1,
            episode_number INTEGER NOT NULL,
            title TEXT NOT NULL,
            video_url TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(anime_id, season, episode_number)
        )
    """)
    db.commit()
    return db


class EpisodeInput(BaseModel):
    season: int = Field(default=1, ge=1, le=100)
    episode_number: int = Field(ge=1, le=10000)
    title: str = Field(min_length=1, max_length=160)
    video_url: HttpUrl


def require_admin(provided_key: Optional[str]):
    if not ADMIN_API_KEY:
        raise HTTPException(status_code=503, detail="ADMIN_API_KEY is not configured.")
    if provided_key != ADMIN_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid admin key.")


@app.get("/")
def health():
    return {"service": "Anime Révolution API", "status": "ok"}


@app.get("/api/anime/{anime_id}/episodes")
def list_episodes(anime_id: int):
    if anime_id <= 0:
        raise HTTPException(status_code=400, detail="Invalid anime ID.")
    with connect() as db:
        rows = db.execute(
            "SELECT id, anime_id, season, episode_number, title, video_url "
            "FROM episodes WHERE anime_id = ? ORDER BY season, episode_number",
            (anime_id,),
        ).fetchall()
    return {"items": [dict(row) for row in rows]}


@app.post("/api/anime/{anime_id}/episodes")
def add_episode(anime_id: int, episode: EpisodeInput, x_admin_key: Optional[str] = Header(default=None)):
    require_admin(x_admin_key)
    if anime_id <= 0:
        raise HTTPException(status_code=400, detail="Invalid anime ID.")
    url = str(episode.video_url)
    if not url.startswith("https://"):
        raise HTTPException(status_code=400, detail="Only HTTPS video URLs are accepted.")
    with connect() as db:
        try:
            cursor = db.execute(
                "INSERT INTO episodes (anime_id, season, episode_number, title, video_url) "
                "VALUES (?, ?, ?, ?, ?)",
                (anime_id, episode.season, episode.episode_number, episode.title.strip(), url),
            )
            db.commit()
        except sqlite3.IntegrityError:
            raise HTTPException(status_code=409, detail="This episode already exists.")
        row = db.execute(
            "SELECT id, anime_id, season, episode_number, title, video_url "
            "FROM episodes WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
    return dict(row)


@app.delete("/api/anime/{anime_id}/episodes/{episode_id}")
def delete_episode(anime_id: int, episode_id: int, x_admin_key: Optional[str] = Header(default=None)):
    require_admin(x_admin_key)
    with connect() as db:
        cursor = db.execute(
            "DELETE FROM episodes WHERE id = ? AND anime_id = ?", (episode_id, anime_id)
        )
        db.commit()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Episode not found.")
    return {"deleted": True}

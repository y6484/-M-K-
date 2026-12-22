import json
import os
import re
from typing import Optional
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, HttpUrl

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY", "")
SUPABASE_PUBLISHABLE_KEY = os.getenv("SUPABASE_PUBLISHABLE_KEY", "")
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
ALLOWED_ORIGINS = [
    x.strip()
    for x in os.getenv(
        "ALLOWED_ORIGINS",
        "https://anime-revolution.vercel.app",
    ).split(",")
    if x.strip()
]

app = FastAPI(title="Anime Révolution Video API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


class VideoInput(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    episode_number: Optional[str] = Field(default=None, max_length=40)
    video_url: HttpUrl
    video_type: str = Field(default="auto", pattern="^(auto|mp4|hls|youtube)$")


def require_config():
    if not SUPABASE_URL or not SUPABASE_PUBLISHABLE_KEY:
        raise HTTPException(
            status_code=503,
            detail="Video database read access is not configured on the server.",
        )


def admin_database_key():
    return SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY


def require_admin(provided_key: Optional[str]):
    if not ADMIN_API_KEY or not admin_database_key():
        raise HTTPException(status_code=503, detail="Admin database secrets are not configured.")
    if provided_key != ADMIN_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid admin key.")


def supabase_request(method: str, path: str, payload=None):
    require_config()
    url = SUPABASE_URL + "/rest/v1/" + path
    is_read = method == "GET"
    api_key = SUPABASE_PUBLISHABLE_KEY if is_read else admin_database_key()
    if not api_key:
        raise HTTPException(status_code=503, detail="Database write access is not configured.")
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    headers = {
        "apikey": api_key,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Prefer": "return=representation",
    }
    # New sb_publishable_ and sb_secret_ keys are not JWTs:
    # send them only in apikey. Legacy service_role keys are JWTs.
    if not is_read and SUPABASE_SECRET_KEY == "" and SUPABASE_SERVICE_ROLE_KEY:
        headers["Authorization"] = "Bearer " + api_key
    request = Request(url, data=body, method=method, headers=headers)
    try:
        with urlopen(request, timeout=15) as response:
            raw = response.read().decode("utf-8")
            return json.loads(raw) if raw else []
    except HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise HTTPException(
            status_code=502,
            detail="Database request failed: " + detail[:300],
        )
    except (URLError, TimeoutError):
        raise HTTPException(
            status_code=502,
            detail="Video database is temporarily unreachable.",
        )


def validate_catalog_id(catalog_id: str):
    if not re.fullmatch(r"[A-Za-z0-9._:-]{1,100}", catalog_id):
        raise HTTPException(status_code=400, detail="Invalid catalogue ID.")


def list_videos(catalog_id: str):
    validate_catalog_id(catalog_id)
    rows = supabase_request(
        "GET",
        "episodes?select=id,anime_id,title,episode_number,video_url,video_type,created_at"
        "&anime_id=eq." + quote(catalog_id, safe="") + "&order=created_at.asc",
    )
    return {"items": rows}


def create_video(catalog_id: str, video: VideoInput, key: Optional[str]):
    require_admin(key)
    validate_catalog_id(catalog_id)
    url = str(video.video_url)
    if not url.startswith("https://"):
        raise HTTPException(status_code=400, detail="Only HTTPS video URLs are accepted.")
    return supabase_request(
        "POST",
        "episodes",
        {
            "anime_id": catalog_id,
            "title": video.title.strip(),
            "episode_number": video.episode_number,
            "video_url": url,
            "video_type": video.video_type,
        },
    )


@app.get("/api/health")
def health():
    return {"service": "Anime Révolution Video API", "status": "ok"}


@app.get("/api/anime/{anime_id}/episodes")
def get_anime_episodes(anime_id: str):
    return list_videos(anime_id)


@app.get("/api/videos/{catalog_id}")
def get_catalog_videos(catalog_id: str):
    return list_videos(catalog_id)


@app.post("/api/anime/{anime_id}/episodes")
def add_anime_episode(
    anime_id: str,
    video: VideoInput,
    x_admin_key: Optional[str] = Header(default=None),
):
    return create_video(anime_id, video, x_admin_key)


@app.post("/api/videos/{catalog_id}")
def add_catalog_video(
    catalog_id: str,
    video: VideoInput,
    x_admin_key: Optional[str] = Header(default=None),
):
    return create_video(catalog_id, video, x_admin_key)


@app.delete("/api/anime/{anime_id}/episodes/{episode_id}")
def delete_anime_episode(
    anime_id: str,
    episode_id: int,
    x_admin_key: Optional[str] = Header(default=None),
):
    return delete_catalog_video(anime_id, episode_id, x_admin_key)


@app.delete("/api/videos/{catalog_id}/{video_id}")
def delete_catalog_video(
    catalog_id: str,
    video_id: int,
    x_admin_key: Optional[str] = Header(default=None),
):
    require_admin(x_admin_key)
    validate_catalog_id(catalog_id)
    rows = supabase_request(
        "DELETE",
        "episodes?id=eq." + str(video_id) + "&anime_id=eq." + quote(catalog_id, safe=""),
    )
    return {"deleted": True, "result": rows}

# Public catalogue search (AniList metadata only; no third-party video scraping).
@app.get("/api/search")
def search_anime(q: str):
    term = q.strip()
    if len(term) < 2:
        raise HTTPException(status_code=400, detail="Search term must contain at least 2 characters.")
    query = """
    query ($search: String) {
      Page(page: 1, perPage: 20) {
        media(search: $search, type: ANIME, isAdult: false, sort: SEARCH_MATCH) {
          id
          title { romaji english native }
          coverImage { large }
          episodes
          format
          status
        }
      }
    }
    """
    payload = json.dumps({
        "query": query,
        "variables": {"search": term},
    }).encode("utf-8")
    request = Request(
        "https://graphql.anilist.co",
        data=payload,
        method="POST",
        headers={"Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urlopen(request, timeout=15) as response:
            result = json.loads(response.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError):
        raise HTTPException(status_code=502, detail="Anime catalogue is temporarily unavailable.")
    if result.get("errors"):
        raise HTTPException(status_code=502, detail="Anime catalogue search failed.")
    return {"items": result.get("data", {}).get("Page", {}).get("media", [])}


# Episode records are supplied by the site's admin using licensed HTTPS sources.
@app.get("/api/episodes/{anime_id}")
def get_episodes(anime_id: str):
    return list_videos(anime_id)


# Resolve only a video URL already stored in this site's authorised episode library.
@app.get("/api/stream")
def get_stream(catalog_id: str, episode_id: int):
    validate_catalog_id(catalog_id)
    rows = supabase_request(
        "GET",
        "episodes?select=id,video_url,video_type&anime_id=eq."
        + quote(catalog_id, safe="")
        + "&id=eq." + str(episode_id) + "&limit=1",
    )
    if not rows:
        raise HTTPException(status_code=404, detail="Episode not found in the authorised video library.")
    return {"stream_url": rows[0]["video_url"], "video_type": rows[0].get("video_type", "auto")}

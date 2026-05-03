import os
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze
import uvicorn

app = FastAPI(title="API Detective")

allowed_origin = os.getenv("ALLOWED_ORIGIN", "http://localhost:4321")

origins = [
    allowed_origin,
    "http://localhost:4321",
    "http://localhost:4322",
    "http://127.0.0.1:4321",
    "http://127.0.0.1:4322",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router)

from fastapi.staticfiles import StaticFiles

# (existing code up to health and sample routes)
@app.get("/api/health")
def health_check():
    return {"status": "ok"}

@app.get("/api/sample")
def get_sample():
    return {
        "user": {
            "id": 1,
            "name": "Alice Johnson",
            "email": "alice@example.com",
            "isAdmin": False,
            "profile": {
                "bio": "Full stack developer",
                "avatar": "https://example.com/avatar.png",
                "followers": 342
            }
        },
        "posts": [
            {
                "id": 101,
                "title": "Getting started with TypeScript",
                "published": True,
                "tags": ["typescript", "javascript", "dev"],
                "likes": 89
            }
        ],
        "meta": {
            "total": 1,
            "page": 1,
            "hasMore": False
        }
    }

# Serve frontend build if it exists
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.environ.get("PORT", 8000)), reload=False)

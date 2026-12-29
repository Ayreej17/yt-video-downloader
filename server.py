import os
import tempfile

import yt_dlp
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

@app.get("/info")
def info(url: str):
    with yt_dlp.YoutubeDL() as ydl:
        info = ydl.extract_info(url, download=False)

    return {
        "Title": info["title"],
        "Length": round(info["duration"] / 60, 2),
    }

@app.get("/download")
def download(url: str):
    temp_dir = tempfile.mkdtemp()

    options = {
        "outtmpl": os.path.join(temp_dir, "%(title)s.%(ext)s"),
        "format": "bestvideo[height<=720]+bestaudio/best[height<=720]",
    }

    with yt_dlp.YoutubeDL(options) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info)

    return FileResponse(
        path=filename,
        filename=os.path.basename(filename),
        media_type="application/octet-stream",
    )

app.mount("/", StaticFiles(directory=".", html=True), name="static")

# YT Downloader

A simple full-stack YouTube video downloader built with **FastAPI**, **yt-dlp**, and vanilla **HTML/CSS/JavaScript**. Paste a YouTube link, fetch the video info, and download it straight to your Desktop.

> **Note:** This is a mini project supported by AI (Gemini AI).

## Features
- Fetches video title and duration before downloading
- Downloads videos up to 720p (`bestvideo[height<=720]+bestaudio`)
- Clean single-page UI served directly by FastAPI
- Button state locking and error handling during downloads
- Runs locally on your own IP address (no cloud rate limits or blocks)

## Tech Stack
- **Backend:** Python, FastAPI, Uvicorn, yt-dlp, FFmpeg
- **Frontend:** HTML, CSS, JavaScript (`fetch` API)

## Setup & Usage

### Option 1: Standalone App (Linux)
No Python setup required.

1. Download `yt-downloader-linux.zip` from the **Releases** page and unzip it.
2. Open a terminal inside the extracted `launcher/` folder.
3. Make it executable (if needed) and run it:
   ```bash
   chmod +x launcher
   ./launcher
   ```
Your browser will automatically open `http://127.0.0.1:8000`. Press `Ctrl + C` in the terminal to stop the server.

*(Make sure `ffmpeg` is installed on your system for merging video and audio.)*

### Option 2: Run From Source (Windows, macOS, or Linux)

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ayreej17/yt-video-downloader.git
   cd yt-video-downloader
   ```

2. **Create and activate a virtual environment**
   - **Linux / macOS:**
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```
   - **Windows (PowerShell):**
     ```powershell
     python -m venv .venv
     .venv\Scripts\Activate.ps1
     ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```
   *(Make sure `ffmpeg` is installed on your system for merging video and audio.)*

4. **Run the app**
   ```bash
   python launcher.py
   ```
   Your browser will automatically open `http://127.0.0.1:8000`. Paste a YouTube URL and click **Download**. Press `Ctrl + C` in the terminal to stop the server.

   *(For UI development with auto-reload, you can run `uvicorn server:app --reload` instead.)*

Videos are saved to your `~/Desktop` folder.# YT Downloader

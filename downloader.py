import yt_dlp

url = input("Paste the URL here: ")

options = {
    "outtmpl": "~/Desktop/%(title)s.%(ext)s",
    "format": "bestvideo[height<=720]+bestaudio/best[height<=720]",
}

with yt_dlp.YoutubeDL(options) as ydl:
    ydl.download([url])

print("Downlaoded successfully!")

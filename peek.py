import yt_dlp

url = input("Paste the Youtube link here: ")

with yt_dlp.YoutubeDL() as ydl:
    info = ydl.extract_info(url, download=False)

duration = round(info["duration"]/60, 2)
print("Title: ", info["title"])
print("Length(seconds): ",duration, "min")

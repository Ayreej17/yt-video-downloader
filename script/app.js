const downloadBtn = document.getElementById("download-button");
let videoInfo = document.getElementById("video-details");
const inputBox = document.getElementById("url-box");

downloadBtn.addEventListener("click", async () => {

  const url = inputBox.value.trim();
  if (!url) {
    videoInfo.textContent = "Please paste a Youtube URL first!";
    return;
  }

  videoInfo.textContent = "Fetching video info...";
  downloadBtn.disabled = true;

  try {
    // 0. Fetch video title & length from /info
    const infoRes = await fetch(`/info?url=${encodeURIComponent(url)}`);
    if (!infoRes.ok) {
      throw new Error("Could not fetch video info");
    }
    const infoData = await infoRes.json();
    videoInfo.textContent = `Downloading: ${infoData.Title} (${infoData.Length} min)...`;

    // 1. Ask FastAPI for the video file
    const dlRes = await fetch(`/download?url=${encodeURIComponent(url)}`);
    if (!dlRes.ok) {
      throw new Error("Download failed on server");
    }

    // 2. Read the response as a raw file (Blob) instead of JSON
    const blob = await dlRes.blob();

    // 3. Create a temporary fake URL pointing to that file in memory
    const downloadUrl = URL.createObjectURL(blob);

    // 4. Create an invisible <a> link, click it to trigger the browser download, then clean up
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `${infoData.Title}.webm`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(downloadUrl);

    videoInfo.textContent = "Done! Check your Downloads folder.";

  } catch(err) {
    videoInfo.textContent = "Something went wrong. Download unsuccessful, check your terminal!";
    console.error(err);
  } finally {
    downloadBtn.disabled = false;
  }

});

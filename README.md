# 🎬 SaveNow - YouTube & Instagram Reels Downloader

A full-stack video downloader web app that allows users to paste YouTube or Instagram Reel URLs and download the content in various formats and resolutions.

> ✅ Built with performance, reliability, and user experience in mind — using Next.js, Express.js, yt-dlp, and FFmpeg.

---

## ✨ Features

- 🔗 Paste and download **YouTube videos (up to 720p) with audio**
- 📲 Download **Instagram Reels**
- 🎚️ Choose from dynamically listed formats (video with audio or audio-only)
- ⚡ Fast response — no media is stored on the server
- 🧩 Uses `yt-dlp` + `ffmpeg` to merge video and audio on-demand
- ☁️ Backend deployed on [Render](https://render.com)
- 🛡️ Optimized for use on free hosting plans (no file storage)

---

## 🛠️ Tech Stack

| Layer      | Tech                                                  |
| ---------- | ----------------------------------------------------- |
| Frontend   | Next.js 15 (App Router), Tailwind CSS                 |
| Backend    | Node.js, Express.js, yt-dlp, FFmpeg                   |
| Tools      | `youtube-dl-exec`, `fs-extra`, `tmp`, `child_process` |
| Deployment | Vercel (frontend), Render.com (backend)               |

---

## 🚀 Getting Started (Local Development)

### 🔧 Prerequisites

- Node.js ≥ 18.x
- FFmpeg installed and available in your system PATH
- Python 3.7+ installed (`python3` or `python` available globally)

---

### 📦 Clone and Setup

```bash
git clone https://github.com/yourusername/savenow.git
cd savenow
npm install
```

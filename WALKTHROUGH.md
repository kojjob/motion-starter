# How to make your first video — a beginner's walkthrough

This guide assumes **you have never written code before**. You don't need to.
You will only edit two text files and run a few commands. By the end you'll
have an MP4 you can upload to YouTube, TikTok, Instagram Reels, or LinkedIn.

**Time required:** 30 minutes the first time, 5 minutes for every video after.

---

## What this thing actually is

Imagine PowerPoint, but instead of clicking "next slide" yourself, the slides
animate automatically and the result saves as a video file. That's what this
project does.

You don't draw the video frame by frame. You write down **what the video
should say** in a small text file (called JSON), and the project turns it
into a polished animated video automatically. Same template, different words
and numbers each time.

The project comes with four ready-made templates:

| Template | What it makes | When to use it |
|---|---|---|
| **Recap** | A multi-section "weekly highlights" video | Weekly updates, monthly recaps, list-style content |
| **StatReveal** | A short video with one big animated number | "We just hit 1,000 customers!", milestone announcements |
| **Comparison** | A "before vs after" video | Product updates, redesigns, transformation stories |
| **TitleCard** | A simple branded text slide | Quotes, announcements, pull-quotes from a podcast |

Each template makes **two videos at once**: one in landscape (for YouTube)
and one in vertical (for TikTok, Reels, Shorts).

---

## What you'll need on your computer

You need three things installed:

1. **Node.js** — a free program that runs the project. Free download.
2. **A code editor** — something to edit text files. We'll use VS Code (free).
3. **The Terminal app** — already on your Mac. We'll find it together.

That's it. No paid software.

---

## Part 1 — Install Node.js (one-time, ~5 minutes)

Node.js is the engine that runs this project. Without it, nothing works.

1. Open your web browser and go to: **https://nodejs.org**
2. You'll see two big green buttons. Click the one labeled **"LTS"** (it stands
   for "Long Term Support" — the stable version). It will download a `.pkg` file.
3. When the file finishes downloading, double-click it. An installer opens.
4. Click "Continue" through every screen, agree to the license, and click
   "Install". You'll be asked for your Mac password. Type it in.
5. When it says "Installation successful", click "Close".

**To check it worked:** open the Terminal app (instructions in Part 3) and type:

```
node --version
```

Press Enter. If you see something like `v20.11.0` (any number is fine), you're done.

---

## Part 2 — Install a code editor (one-time, ~3 minutes)

You need somewhere to read and edit the project's text files. **VS Code** is
the most popular free editor.

1. Go to: **https://code.visualstudio.com**
2. Click the big blue "Download for Mac" button.
3. When it finishes, you'll have a `.zip` file in your Downloads folder.
   Double-click it to unzip — you'll get a "Visual Studio Code" app.
4. Drag that app into your **Applications** folder. (Open Finder, click
   "Applications" in the sidebar, drag the app in.)
5. Open Applications → double-click "Visual Studio Code". The first time it
   opens, your Mac may ask "are you sure you want to open this?" — click "Open".

You don't need to learn VS Code. We'll only use it to edit two text files.

---

## Part 3 — Find and open the Terminal

The Terminal is a black window where you type commands. It's already installed.

1. Press **Cmd + Space** on your keyboard. A search bar opens.
2. Type **Terminal** and press Enter.
3. A small dark window appears. This is the Terminal.

You'll see something like:

```
yourname@MacBook-Pro ~ %
```

That blinking cursor is where you type commands. Don't worry about what the
text before it means.

---

## Part 4 — Make a working copy of the project

The starter project lives at `~/templates/remotion-starter`. The squiggle
`~` means "your home folder". You don't want to edit that copy directly —
you want a fresh copy for your project so the template stays clean for
next time.

In the Terminal, type this command and press Enter:

```bash
cp -r ~/templates/remotion-starter ~/Desktop/my-first-video
```

What this does, in plain English:

- `cp` means "copy".
- `-r` means "include all the folders inside, not just the files at the top".
- `~/templates/remotion-starter` is where the original lives.
- `~/Desktop/my-first-video` is where the copy goes (your Desktop, in a new
  folder called `my-first-video`).

Look on your Desktop. You should now see a folder called `my-first-video`.
You can rename it later — it's just a folder.

---

## Part 5 — Move into your new folder

Tell the Terminal "I'm working in this folder now":

```bash
cd ~/Desktop/my-first-video
```

`cd` means "change directory" (directory = folder). After you press Enter,
nothing visible happens, but the Terminal is now "inside" that folder.

---

## Part 6 — Install the project's pieces (one-time per project)

The project needs to download some other free programs it depends on. You do
this once per project.

```bash
npm install
```

Press Enter. **This will take 2–10 minutes the first time.** You'll see a
lot of text scrolling. That's normal. It's downloading about 500 MB of
software, including a small invisible web browser the project uses to draw
the video frames.

When it finishes, you'll see your prompt back (`yourname@MacBook-Pro ...`).
There may be some yellow "warning" messages — ignore those, they're harmless.

If you see red **error** messages, jump to the "Common problems" section at
the bottom of this guide.

---

## Part 7 — Open the studio (this is where the magic happens)

```bash
npm start
```

After a few seconds, your web browser opens automatically to a page that
looks like a video editing app. This is **Remotion Studio**.

What you see:

- **Left side:** a list of 8 video templates. They look like
  `Recap-horizontal`, `Recap-vertical`, `StatReveal-horizontal`, etc.
  Each template has a "horizontal" version (for YouTube) and a "vertical"
  version (for TikTok).
- **Middle:** a video preview. There's a play button at the bottom.
- **Bottom:** a timeline (the long bar) showing how the video unfolds over time.

**Click `Recap-horizontal` on the left.** The middle preview will show a
sample video. Click play. You'll see a 30-second weekly digest video play.

Don't close the Terminal window. As long as it's running, the studio works.
If you close it, the studio stops. To open it again later, repeat Part 5
(navigate to the folder) and Part 7 (run `npm start`).

---

## Part 8 — Make it your brand

Right now the video says "Acme" and uses blue colors. Let's change that.

Open VS Code. Then:

1. In VS Code, go to the menu bar at the top: **File → Open Folder...**
2. Navigate to your Desktop and pick the `my-first-video` folder. Click "Open".
3. If VS Code asks "Do you trust the authors of the files?", click "Yes, I trust".

In the left sidebar of VS Code, you'll see all the project files. Find and
click the file called **`branding.json`** (it's near the top).

You'll see something like this:

```json
{
  "name": "Acme",
  "tagline": "Make X your edge.",
  "ctaUrl": "acme.com",
  "ctaLabel": null,
  "colors": {
    "bg": "#0f1923",
    "surface": "#1a2632",
    "brand": "#1f8cf9",
    ...
  }
}
```

### What each field does

| Field | What it controls | Example |
|---|---|---|
| `name` | Your brand or project name (used in places where the video says "AcmeBrand") | `"My Cool Startup"` |
| `tagline` | One-line message shown at the end of recap videos | `"Your time, multiplied."` |
| `ctaUrl` | The URL/button text shown at the end (your website) | `"mycoolstartup.com"` |
| `ctaLabel` | Override for the button text. Leave as `null` to use `ctaUrl` directly | `"Try free"` or `null` |
| `colors.bg` | The background color of every video | `"#0f1923"` (dark navy) |
| `colors.brand` | The accent color (CTA button, highlights) | `"#1f8cf9"` (blue) |
| `colors.light` | Main text color (usually near-white) | `"#f5f7f8"` |

### About those `#` color codes

Computers describe colors as 6-letter codes starting with `#`. For example:

- `#000000` is pure black
- `#FFFFFF` is pure white
- `#FF0000` is red
- `#1f8cf9` is the blue this project uses

You don't need to memorize these. Pick colors at:
**https://coolors.co/generate** — click around, then copy the hex code
(the `#XXXXXX` thing) into your branding file.

### Edit the file

Try changing `name` from `"Acme"` to your project name. Keep the quotes:

```json
"name": "My Cool Startup",
```

Save the file (Cmd + S). **Switch back to your browser with the studio open.**
The preview updates automatically. Click play — you'll hear nothing (no audio
yet) but you'll see your new name in the video.

### About the JSON file format

JSON is just a text file with strict rules:

- Every name (like `"name"`) is in **double quotes**.
- Text values are in **double quotes**: `"My brand"`.
- Numbers are NOT in quotes: `8`.
- Each item ends with a **comma**, except the very last one.
- Curly braces `{ }` group things together.

If you break a rule, the video preview will go blank or show a red error.
Look at the file carefully — usually it's a missing quote or comma.

---

## Part 9 — Change what the video says

Each video template reads a different "data" file from the `data/` folder.

In VS Code's sidebar, click the `data/` folder to expand it. You'll see:

- `recap.sample.json` — content for the Recap template
- `stat.sample.json` — content for the StatReveal template
- `comparison.sample.json` — content for the Comparison template
- `title.sample.json` — content for the TitleCard template

### Example: edit the Recap video

Click `data/recap.sample.json`. You'll see something like:

```json
{
  "subtitle": "Weekly digest",
  "title": "AcmeBrand · Week of May 4",
  "items": [
    {
      "label": "Stockout",
      "badgeColor": "warning",
      "headline": "RivalGoods went out of stock",
      "detail": "3 SKUs unavailable for 48h"
    },
    ...
  ]
}
```

### What each field does

| Field | What it does |
|---|---|
| `subtitle` | Small label above the title (e.g. "Weekly digest"). Optional. |
| `title` | The big title shown on the opening scene. |
| `items` | A list of things to show, each gets its own scene in the video. |

For each item in `items`:

| Field | What it does |
|---|---|
| `label` | A small badge/pill at the top of the scene (e.g. "Stockout"). Optional. |
| `badgeColor` | The pill color. One of: `"brand"`, `"success"`, `"danger"`, `"warning"`, `"muted"`. |
| `headline` | The big headline of that scene. **This is the most important text.** |
| `detail` | A smaller line of explanation under the headline. Optional. |
| `stat` | Optional animated number (e.g. an old price → new price). |

### Try editing it

Replace the content with something about your project. For example:

```json
{
  "subtitle": "This week",
  "title": "My Cool Startup · May 7",
  "items": [
    {
      "label": "Milestone",
      "badgeColor": "success",
      "headline": "We launched the beta",
      "detail": "47 people signed up in 24 hours."
    },
    {
      "label": "Press",
      "badgeColor": "brand",
      "headline": "Featured in TechCrunch",
      "detail": "Read the article on our homepage."
    }
  ]
}
```

Save (Cmd + S). Switch to your browser. The preview updates. The video is
now about your project.

### How long is the video?

The Recap template adjusts its length to match how many items you list:

- 1 item → ~13 seconds
- 3 items → ~23 seconds
- 5 items → ~33 seconds

Other templates (StatReveal, Comparison, TitleCard) have fixed durations.

---

## Part 10 — Save the finished video as an MP4

Saving (called "rendering") turns the live preview into a video file you
can upload anywhere.

Go back to the **Terminal**. Make sure you're still in the project folder
(check the prompt — it should end in `my-first-video %` or similar).

If the studio is still running, you have two options:

- **Easiest:** click "Render" in the top-right of the studio in your browser,
  pick a composition, click "Render video". It saves into the `out/` folder
  inside the project.

- **Or via Terminal:** open a **new** Terminal window (Cmd + N). Run:

  ```bash
  cd ~/Desktop/my-first-video
  npm run build:recap
  ```

  This saves both the YouTube version (`out/recap.mp4`) and the TikTok
  version (`out/recap-vertical.mp4`).

Other commands:

| Command | What it makes |
|---|---|
| `npm run build:recap` | Recap, both aspect ratios |
| `npm run build:stat` | StatReveal, both aspect ratios |
| `npm run build:comparison` | Comparison, both aspect ratios |
| `npm run build:title` | TitleCard, both aspect ratios |
| `npm run build:all` | Everything (slowest) |

### Find the finished file

In Finder, open `~/Desktop/my-first-video/out/`. You'll see your `.mp4` files.
Double-click any of them to play in QuickTime.

You can drag these files directly into:
- YouTube uploader
- TikTok web uploader
- Instagram (use the desktop site or DM yourself the file from Mac)
- LinkedIn post composer

---

## Part 11 — Common problems and fixes

### "command not found: npm"

Node.js didn't install correctly. Repeat Part 1, then **restart your Terminal**
(quit it completely with Cmd + Q, reopen). The change won't take effect in
an old Terminal window.

### "command not found: cd" or any command at all

You're not in the Terminal app — you're in a different window. Open Terminal
again from Spotlight (Cmd + Space → "Terminal").

### The studio shows a blank screen or red error after I edited a JSON file

You broke the JSON formatting. Common mistakes:

- **Missing comma** between two items.
- **Trailing comma** after the last item — JSON does not allow this.
- **Forgot a closing brace** `}` or bracket `]`.
- **Used "smart quotes"** (those curly `"` `"` quotes Word inserts). Must be
  straight quotes `"`.

Fix: undo your changes (Cmd + Z several times in VS Code) and try again,
making one small change at a time.

### "EADDRINUSE: address already in use" when running `npm start`

Another studio is already running on this Mac. Either close the other Terminal
window where it's running, or in your current Terminal press **Ctrl + C** to
stop, then try again.

### Video preview is frozen or never plays

In the studio, look at the bottom-right corner. There's a play/pause button.
Click pause then play. If still frozen, refresh the browser page (Cmd + R).

### The first `npm install` is taking forever

Normal. It downloads about 500 MB the first time, including a tiny web
browser used to render frames. **Anything under 15 minutes is fine.** If
it's been longer than 15 minutes, your internet may have dropped — press
Ctrl + C to cancel, then try `npm install` again. It picks up where it left off.

### My font doesn't look like the example

The default fonts use whatever your system has. To use a specific font like
"Inter":

1. In Terminal: `npm install @remotion/google-fonts`
2. Open `src/index.ts` in VS Code.
3. Add at the top:
   ```ts
   import { loadFont } from "@remotion/google-fonts/Inter";
   loadFont();
   ```
4. Save. Refresh the studio.

---

## Part 12 — What to do next

You've made one video. To make your second:

1. **Edit `data/recap.sample.json`** with new content.
2. **Run `npm run build:recap`** in the Terminal (from inside the project folder).
3. **Find the new MP4** in the `out/` folder.

To make a different *type* of video, edit a different file:

- For a "we hit a milestone" video → edit `data/stat.sample.json`,
  then `npm run build:stat`
- For a "before/after" video → edit `data/comparison.sample.json`,
  then `npm run build:comparison`
- For a quote/announcement card → edit `data/title.sample.json`,
  then `npm run build:title`

To start a brand-new project (different brand, different content):

```bash
cp -r ~/templates/remotion-starter ~/Desktop/another-project
cd ~/Desktop/another-project
npm install
npm start
```

Each project is independent — change `branding.json` in each one.

---

## Glossary — words you might see

| Word | What it means in this project |
|---|---|
| **Terminal** | The Mac app where you type commands. |
| **Command** | A line you type into the Terminal and press Enter. |
| **Folder / directory** | Same thing. A container for files. |
| **JSON** | A text file format. The project stores video content in JSON files. |
| **Hex code** | A 6-character color name like `#1f8cf9`. |
| **Render** | The act of saving the live preview as a final video file (.mp4). |
| **Composition** | One video definition. The studio has 8 (4 templates × 2 sizes). |
| **Aspect ratio** | The shape of the video. Landscape (16:9) for YouTube; vertical (9:16) for TikTok/Reels. |
| **npm** | The tool that downloads the pieces this project depends on. Stands for "Node Package Manager". |
| **Studio** | The browser-based preview app you opened with `npm start`. |

---

## A reasonable mental model

You can think of the project as a **video factory**:

1. **`branding.json`** is the factory's **brand stamp**. It controls the colors
   and the name printed on every video.
2. **`data/*.json`** files are **shipping orders**. Each one says "make one
   video with this exact text and these exact numbers."
3. **`npm start`** opens a **live preview window** at the factory.
4. **`npm run build:something`** is the **shipping department**. It packages
   the order into a final MP4 file in the `out/` folder.

When you want a new video, you write a new shipping order (edit a JSON file)
and tell the factory to ship (run a build command). Same factory, same brand,
new contents.

That's it. You don't need to know how the factory machines work. You just
need to write good shipping orders.

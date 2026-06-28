# Mukttha Reel — Editing Guide

## Setup (run once)
```bash
cd mukttha-reel
npm install
```

## Drop your clips in
Copy all your .mp4 files into the `public/` folder.

## Define your cuts in src/clips.ts

Open `src/clips.ts`. For every clip, add an entry like this:

```ts
{
  id:        "clip-02",
  file:      "clip-02-main.mp4",   // filename inside public/
  startFrom: 3 * FPS,              // skip first 3 seconds (the "gas")
  endAt:     18 * FPS,             // use up to 18 s
  label:     "Main point 1",
},
```

**Quick reference — seconds → frames (at 30 fps):**
| Seconds | Frames |
|---------|--------|
| 1       | 30     |
| 2       | 60     |
| 5       | 150    |
| 10      | 300    |
| 14      | 420    |

## Preview in Remotion Studio (live scrubbing)
```bash
npm run studio
```
Open `http://localhost:3000` in your browser.
You'll see a timeline with each labelled clip. Scrub through and adjust
`startFrom` / `endAt` values in `clips.ts` — the studio hot-reloads instantly.

## Export the final reel
```bash
npm run render
```
Output: `out/reel.mp4` — 1080×1920, 30 fps, ready for Instagram/Reels.

## Current timeline
| # | Clip file             | In (s) | Out (s) | Duration |
|---|-----------------------|--------|---------|----------|
| 1 | clip-01-intro.mp4     | 0      | 14      | 14 s     |
| … | _add more clips here_ | —      | —       | —        |

## When you send me a new clip
Just say: "here's clip 02" and paste or upload the file.
I'll tell you the exact `startFrom`/`endAt` values to remove the filler
and add it to the timeline.

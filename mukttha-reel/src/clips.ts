/**
 * CLIP TIMELINE CONFIGURATION
 * ─────────────────────────────
 * Sorted by iPhone file number (shooting order).
 * Adjust startFrom / endAt to cut the "gas" once you've watched each clip.
 *
 * Quick math — seconds × 30 = frames (30 fps):
 *   1 s = 30  |  2 s = 60  |  3 s = 90  |  5 s = 150  |  10 s = 300
 *
 * Workflow:
 *  1. Drop all .MOV files into /public/ (rename to match `file` below)
 *  2. npm run studio  →  scrub through each clip, note the timestamps
 *  3. Update startFrom / endAt here (hot-reloads instantly)
 *  4. npm run render  →  exports out/reel.mp4
 */

export const FPS    = 30;
export const WIDTH  = 1080;
export const HEIGHT = 1920; // 9:16 vertical reel

export interface ClipDef {
  id:        string;
  file:      string;
  startFrom: number;        // frame to start reading inside source
  endAt:     number;        // frame to stop  reading inside source
  label:     string;
  volume?:   number;        // 0–1, default 1
}

// ─────────────────────────────────────────────────────────────────────────────
// Drive file → local filename map (download these and rename before rendering)
//
//  IMG_6665.MOV  ←  https://drive.google.com/file/d/1TsnvX12uZTF0kbRP2eYRhdF4b9bOPXGU
//  IMG_6666.MOV  ←  https://drive.google.com/file/d/187tDeMjcB-oWVVdOjWgKWRwm3alOdp0P
//  IMG_6667.MOV  ←  https://drive.google.com/file/d/1t42XFU3b0FnX_55IoEp7ESinJ21fLi4t
//  IMG_6668.MOV  ←  https://drive.google.com/file/d/1juy7ChU6keyhBjO9mVWX55NGh-YxGowq
//  IMG_6669.MOV  ←  https://drive.google.com/file/d/1wZa3e4GG3VCQJ0N-wPuFNZaIr9k1mfQJ
//  IMG_6670.MOV  ←  https://drive.google.com/file/d/1gmV7XrBpnFuceGBYDjLaYNRhbev5SW_f
//  IMG_6671.MOV  ←  https://drive.google.com/file/d/1b4ema9FohlMZb0C0glYasxJmtolnfKbJ
//  IMG_6672.MOV  ←  https://drive.google.com/file/d/1zzsfoEV6nOnjQnzkCpTopFmQKLe1Aa3A
//  IMG_6673.MOV  ←  https://drive.google.com/file/d/1O-XmQnDDDmVBApSWN9_MCQTycONkhNii
//  IMG_6674.MOV  ←  https://drive.google.com/file/d/1AXY473fQzHOR0GaM-NbEZB9VGov24KV2
//  IMG_6675.MOV  ←  https://drive.google.com/file/d/1TEShdbInJQJMa40fM6NpqrZhukyB7qig
//  IMG_6676.MOV  ←  https://drive.google.com/file/d/1Ra_1495KLoy_dZjBv3w_8LpGoZYVt4ne
//  IMG_6677.MOV  ←  https://drive.google.com/file/d/1idwzupuPHboayWRbDCcHljfvVFS9SN-M
// ─────────────────────────────────────────────────────────────────────────────

export const CLIPS: ClipDef[] = [

  // ── 01 · INTRO ─────────────────────────────────────────────────────────────
  // Source: Video498.mp4 — first 14 s confirmed by user
  {
    id:        "clip-01-intro",
    file:      "clip-01-intro.mp4",
    startFrom: 0,
    endAt:     14 * FPS,   // 0 s → 14 s
    label:     "01 · Intro",
    volume:    1,
  },

  // ── 02 · IMG_6665 (62 MB) ──────────────────────────────────────────────────
  // TODO: watch clip, tighten startFrom / endAt
  {
    id:        "clip-02",
    file:      "IMG_6665.MOV",
    startFrom: 1 * FPS,    // skip 1 s of gas at start
    endAt:     999 * FPS,  // ← placeholder: plays to end; reduce once you know duration
    label:     "02 · IMG_6665",
    volume:    1,
  },

  // ── 03 · IMG_6666 (47 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-03",
    file:      "IMG_6666.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "03 · IMG_6666",
    volume:    1,
  },

  // ── 04 · IMG_6667 (40 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-04",
    file:      "IMG_6667.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "04 · IMG_6667",
    volume:    1,
  },

  // ── 05 · IMG_6668 (43 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-05",
    file:      "IMG_6668.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "05 · IMG_6668",
    volume:    1,
  },

  // ── 06 · IMG_6669 (56 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-06",
    file:      "IMG_6669.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "06 · IMG_6669",
    volume:    1,
  },

  // ── 07 · IMG_6670 (89 MB — longest clip) ───────────────────────────────────
  {
    id:        "clip-07",
    file:      "IMG_6670.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "07 · IMG_6670",
    volume:    1,
  },

  // ── 08 · IMG_6671 (47 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-08",
    file:      "IMG_6671.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "08 · IMG_6671",
    volume:    1,
  },

  // ── 09 · IMG_6672 (43 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-09",
    file:      "IMG_6672.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "09 · IMG_6672",
    volume:    1,
  },

  // ── 10 · IMG_6673 (43 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-10",
    file:      "IMG_6673.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "10 · IMG_6673",
    volume:    1,
  },

  // ── 11 · IMG_6674 (28 MB — shortest) ───────────────────────────────────────
  {
    id:        "clip-11",
    file:      "IMG_6674.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "11 · IMG_6674",
    volume:    1,
  },

  // ── 12 · IMG_6675 (73 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-12",
    file:      "IMG_6675.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "12 · IMG_6675",
    volume:    1,
  },

  // ── 13 · IMG_6676 (67 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-13",
    file:      "IMG_6676.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "13 · IMG_6676",
    volume:    1,
  },

  // ── 14 · IMG_6677 (51 MB) ──────────────────────────────────────────────────
  {
    id:        "clip-14",
    file:      "IMG_6677.MOV",
    startFrom: 1 * FPS,
    endAt:     999 * FPS,
    label:     "14 · IMG_6677",
    volume:    1,
  },
];

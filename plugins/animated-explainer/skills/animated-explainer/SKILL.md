---
name: animated-explainer
description: Make animated explainer videos (MP4) with Remotion — Claude writes the script, plans every shot as a storyboard, picks or builds a visual style, adds voiceover/music, and renders the film frame by frame. Use when the user asks for an explainer video, animated video, motion video, promo/reel/short, "video untuk explain X", or wants to turn a topic, script, or voiceover into an animated video.
---

# Animated Explainer Videos

Builds an explainer video as a Remotion project driven by one file: `src/storyboard.json`.
The template in this skill's `template/` folder already renders; your job is the script, the
storyboard, the style, and any new scene types the story needs.

## Workflow

1. **Brief** — get: topic, audience, length (default 30–60 s), format (vertical 1080x1920 for
   Reels/TikTok/Shorts, 1920x1080 for YouTube/slides), language, style, and whether they have a
   voiceover file or music. Ask only what you can't sensibly default.
2. **Script** — write the narration, ~2.3 words per second. Short lines, one idea per scene.
   Show it to the user before building if it's longer than ~60 s or they care about wording.
3. **Scaffold** — copy the template into the user's project folder (not into this skill):
   ```bash
   cp -R "<this skill's base directory>/template" ./<video-name>
   cd <video-name> && npm install
   ```
4. **Storyboard** — fill `src/storyboard.json` (schema below). One scene per script line.
   Duration of a scene = its narration length + ~0.5 s breathing room. At 30 fps, 1 s = 30 frames.
5. **Style** — set `style` in the storyboard from a preset in `references/styles.md`, or build a
   custom one from images the user likes (pull 4–5 colours and the font feel from them).
6. **Audio** — put files in `public/`: `voiceover.mp3` and/or `music.mp3`, then set
   `audio.voiceover` / `audio.music`. If there is a voiceover, time scenes to it: get its
   length with `npx remotion ffprobe public/voiceover.mp3`, and sentence start times from a
   transcript with timestamps (e.g. Whisper) or from the user. Each scene starts where its
   sentence starts. Music is looped and faded out over the last second automatically.
7. **Preview** — `npx remotion studio` opens a live preview for the user to scrub through.
8. **Render** — `npx remotion render Explainer out/video.mp4`. Grab stills to check frames
   yourself: `npx remotion still Explainer out/frame.png --frame=<n>`, then Read the PNG.
   Check a frame from every scene before handing over.

## storyboard.json schema

```json
{
  "width": 1080, "height": 1920, "fps": 30,
  "style": "clean-light",
  "audio": { "voiceover": "voiceover.mp3", "music": "music.mp3", "musicVolume": 0.15 },
  "scenes": [
    { "type": "title",     "duration": 90, "title": "...", "subtitle": "..." },
    { "type": "caption",   "duration": 60, "text": "frame by frame", "highlight": ["frame"] },
    { "type": "checklist", "duration": 120, "heading": "Claude", "items": ["Writes the script", "..."] },
    { "type": "bignumber", "duration": 75, "value": 99, "label": "..." },
    { "type": "cards",     "duration": 90, "heading": "...", "cards": [{"title": "...", "body": "..."}] },
    { "type": "image",     "duration": 90, "src": "photo.png", "caption": "..." },
    { "type": "compare",   "duration": 180, "heading": "...", "left": {"label": "A", "text": "..."}, "right": {"label": "B", "text": "..."}, "footer": "..." },
    { "type": "journey",   "duration": 300, "heading": "...", "steps": [{"title": "Periksa", "sub": "..."}] },
    { "type": "columns",   "duration": 240, "heading": "...", "columns": [{"title": "Berhenti", "color": "#C2410C", "items": ["..."]}] },
    { "type": "timeline",  "duration": 210, "heading": "...", "tag": "Cadangan", "phases": [{"date": "...", "title": "...", "body": "..."}] }
  ]
}
```

- `duration` is in frames. `style` is a preset name or an inline object with the same keys as
  a preset (`bg`, `fg`, `muted`, `accent`, `accent2`, `card`, `font`, `radius`). Presets: clean-light,
  dark-keynote, paper, bold-pop, dr-teal (Dental Republik teal + orange, Plus Jakarta Sans).
- For a projector / slides use 1920x1080; layout padding adapts to landscape automatically.
- Audio keys are optional; omit them for a silent video. Images go in `public/`.

## Adding a new scene type

When the story needs a visual the template doesn't have (a chart, a map, a timeline, a diagram,
an illustrated character):
1. Create `src/scenes/<Name>.tsx` that takes `{ scene, style }` — copy the shape of an existing scene.
2. Animate with `useCurrentFrame()` + `spring()` / `interpolate()` from `remotion`. Never use CSS
   transitions or `setTimeout` — Remotion renders frames independently, so all motion must be a
   pure function of the frame number.
3. Register it in the `SCENES` map in `src/Explainer.tsx`.

## Quality rules

- One idea on screen at a time; text large enough to read on a phone (≥ 56 px on 1080 wide).
- Every scene enters with motion (spring in, stagger items 4–6 frames apart) — no static slides.
- Keep within the safe area: 80 px side margins, avoid the bottom 300 px on vertical video
  (platform UI covers it).
- Captions follow the narration word for word if there is a voiceover.
- Don't use copyrighted music or logos unless the user supplies them.

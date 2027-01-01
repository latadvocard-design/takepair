# Takepair

Takepair is an early-stage, local-first tool for creators who work with multiple takes of short AI-generated videos. It helps them compare two versions, assemble selected excerpts, and add timestamped markers without uploading their footage.

**Current version:** an offline, dependency-free browser prototype for desktop use. The planned product is a Windows video editor for short-form creators, with a workflow built around comparing, selecting, editing and exporting AI-generated takes.

## What works today

- Side-by-side synchronized A/B playback with a shared timeline.
- Local video imports, slow playback and 0.1-second stepping.
- One-click numbered markers for either or both takes, with optional comments.
- Mark in/out points on the shared playhead, add excerpts from A or B to a continuous assembly, reorder and delete segments, undo assembly changes, and download a versioned JSON edit plan.
- Single-window playback of the resulting sequence, with scrubbing, source audio and switching back to A/B comparison.
- Optional text report and JSON edit plan.
- English and Russian interface; a built-in synthetic demo.
- Unit tests for review timing and report generation.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned Windows editing, reusable text presets, adjustable social-media safe zones, local MP4 export and LocalSend integration. Planned features are marked separately from the working prototype. Community feedback and reproducible test cases are welcome.

**[Русская инструкция](README.ru.md)** · English and Russian interface · No dependencies · Runs offline

## Try it

Download and extract the source, then open `dist/index.html` in a modern desktop browser. Choose **EN** in the header. For a hosted version, serve the contents of `dist/` as static files. No API key, build or registration is needed by the app.

1. Press play to compare the two built-in animated illustrations, or choose two local video files together. The first file returned by your picker is A. Select a take’s name to replace only that file.
2. Both takes start at zero. Scrub the shared timeline, try 0.5× or 0.25× speed, or step 0.1 seconds at a time. The speaker button selects the audio source. The example is silent.
3. Click **Add marker** at any moment, even while playing. Markers are numbered automatically; comments are optional. Click a marker to revisit its source time.
4. Open **Report** and copy or download the optional UTF-8 text report **before leaving the page**. The report includes file names and text, including any unfinished note in the editor. Review them before sharing.

## Assemble selected segments

Move the shared playhead to the start of an excerpt and click **Set in**. Move it to the end and click **Set out**, then choose **+ Take A** or **+ Take B**. Repeat to form the intended sequence. Use the arrows to reorder, remove an excerpt to close its gap, or undo the last assembly change. Clicking an excerpt jumps to its source start. The optional **Plan JSON** button in Report downloads a JSON document with source names, source in/out points and contiguous output positions in integer milliseconds.

Click **Preview assembly** to play the selected excerpts sequentially in a single Result window. Scrub on the output timeline, or switch back to Compare A/B. Browser decoding may cause brief delays at cuts. MP4 export is not implemented yet. The optional JSON plan contains filenames; it is not a project-transfer feature.

## Example review

```text
Takepair
A · pan-left.mp4
B · pan-right.mp4
Shared duration · 00:07.5

#1 00:01.8 [B]
#2 00:04.1 [A+B] Cut before the door closes.
```

## Boundaries

- Only the overlap is played, ending at the shorter duration. This is visual comparison, not a frame-accurate synchronization or video editing system. Files with different starting actions must be aligned before import.
- The browser must decode two videos at once. Try smaller H.264 MP4 files if playback stalls. Some phones limit concurrent video or audio playback.
- The app uses in-memory notes and local object URLs. It sends no selected videos or notes over the network. Closing or reloading clears notes and selected segments. The review export saves text; the separate edit-plan export saves JSON, not video.
- No accounts, AI inference, analytics or cloud file storage are built in.

## Development

Source is shipped directly in `dist/`. The UI is in `app.js`, review calculations in `review.js`, assembly logic in `edit.js`, and the animated example is drawn in `scene.js`. Run `node --test` from the root with Node.js 20 or newer. See [contribution notes](CONTRIBUTING.md) for manual checks.


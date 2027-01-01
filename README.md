# Takepair

Takepair is an early-stage, local-first tool for creators who work with multiple takes of short AI-generated videos. It helps them compare two versions, select the better take, and record timestamped feedback without uploading their footage.

**Current version:** an offline, dependency-free browser prototype for desktop use. The planned product is a Windows video editor for short-form creators, with a workflow built around comparing, selecting, editing and exporting AI-generated takes.

## What works today

- Side-by-side synchronized A/B playback with a shared timeline.
- Local video imports, slow playback and 0.1-second stepping.
- Timestamped notes for either or both takes.
- Selecting the preferred take and exporting a text review.
- English and Russian interface; a built-in synthetic demo.
- Unit tests for review timing and report generation.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned Windows editing, reusable text presets, adjustable social-media safe zones, local MP4 export and LocalSend integration. These features are not implemented yet. Community feedback and reproducible test cases are welcome.

**[Русская инструкция](README.ru.md)** · English and Russian interface · No dependencies · Runs offline

## Try it

Download and extract the source, then open `dist/index.html` in a modern desktop browser. Choose **EN** in the header. For a hosted version, serve the contents of `dist/` as static files. No API key, build or registration is needed by the app.

1. Press play to compare the two built-in animated illustrations, or choose two local video files together. The first file returned by your picker is A. Select a take’s name to replace only that file.
2. Both takes start at zero. Scrub the shared timeline, try 0.5× or 0.25× speed, or step 0.1 seconds at a time. The speaker button selects the audio source. The example is silent.
3. Pause and attach a note to A, B or both. Click any saved time to revisit it. Select the take you prefer.
4. Export and copy or download the UTF-8 text report **before leaving the page**. The report includes file names and text, including any unfinished note in the editor. Review them before sharing.

## Example review

```text
Takepair
A · pan-left.mp4
B · pan-right.mp4
Shared duration · 00:07.5
Editor’s pick · A

00:01.8 [B] The wrist jumps on the turn.
00:04.1 [A+B] Cut before the door closes.
```

## Boundaries

- Only the overlap is played, ending at the shorter duration. This is visual comparison, not a frame-accurate synchronization or video editing system. Files with different starting actions must be aligned before import.
- The browser must decode two videos at once. Try smaller H.264 MP4 files if playback stalls. Some phones limit concurrent video or audio playback.
- The app uses in-memory notes and local object URLs. It sends no selected videos or notes over the network. Closing or reloading clears the session. Export saves text only.
- No accounts, AI inference, analytics or cloud file storage are built in.

## Development

Source is shipped directly in `dist/`. The UI is in `app.js`, review calculations in `review.js`, and the animated example is drawn in `scene.js`. Run `node --test` from the root with Node.js 20 or newer. See [contribution notes](CONTRIBUTING.md) for manual checks.


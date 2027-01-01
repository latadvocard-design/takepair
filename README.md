# Takepair

Takepair is an early-stage, local-first tool for creators who work with multiple takes of short AI-generated videos. It helps them compare two versions, assemble selected excerpts, and add timestamped markers without uploading their footage.

**Current version:** an offline, dependency-free browser prototype for desktop use. The planned product is a Windows video editor for short-form creators, with a workflow built around comparing, selecting, editing and exporting AI-generated takes.

## What works today

- Side-by-side synchronized A/B playback with a shared timeline.
- Local video imports, slow playback and frame-interval stepping with estimated or manually selected FPS.
- Numbered range selections for A, B or both alternatives, with optional comments.
- Select ranges by dragging under the shared playhead or setting endpoints, drag saved excerpts into a continuous assembly, drag to reorder, delete, undo, and download a versioned JSON edit plan.
- Independent third player for the assembled sequence, preserving both source views, with its own scrubber and audio.
- Optional text report and JSON edit plan.
- English and Russian interface; a built-in synthetic demo.
- Unit tests for review timing and report generation.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned Windows editing, reusable text presets, adjustable social-media safe zones, local MP4 export and LocalSend integration. Planned features are marked separately from the working prototype. Community feedback and reproducible test cases are welcome.

**[Русская инструкция](README.ru.md)** · English and Russian interface · No dependencies · Runs offline

## Try it

Download and extract the source, then open `dist/index.html` in a modern desktop browser. Choose **EN** in the header. For a hosted version, serve the contents of `dist/` as static files. No API key, build or registration is needed by the app.

1. Press play to compare the two built-in animated illustrations, or choose two local video files together. The first file returned by your picker is A. Select a take’s name to replace only that file.
2. Both takes start at zero. Scrub the shared timeline, try 0.5× or 0.25× speed, or step by the selected frame interval. The speaker button selects the audio source. The example is silent.
3. Drag a range on the strip below the player or mark its start and end in the side panel. Choose A, B or Both, then **Save excerpt**. Both saves two alternatives, not two automatically assembled clips. Comments are optional.
4. Open **Report** and copy or download the optional UTF-8 text report **before leaving the page**. The report includes file names and text. Review them before sharing.

## Assemble selected segments

Drag a saved excerpt into the assembly, or click its + button. The excerpt library is chronological by default; dragging items in the library switches it to manual order. Drag the colored blocks to reorder the assembly, remove an excerpt to close its gap, or undo. The optional **Plan JSON** button exports source names, source in/out points and output positions.

Click **Preview assembly** to watch in the third Result player, with independent seeking and source audio. Both source views stay in place and the excerpt library moves below. Arrow keys step the last active player even when a button has focus. Auto FPS estimates common rates from displayed frames during playback, defaults to 30 until measured, and supports manual overrides. Exact frame indexing, especially for variable-frame-rate files, is not guaranteed. Browser decoding may cause brief delays at cuts. MP4 export and the separate full editing workspace are planned, not implemented.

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


# Takepair roadmap

Takepair focuses on the repeated review-and-edit loop for short AI-generated video takes. This is an early-stage project, not a finished editor.

## Available in the prototype
- [x] Side-by-side video comparison
- [x] Shared playback, speed and seeking
- [x] Numbered range selections, A/B alternatives and optional comments
- [x] Plain-text review export
- [x] Select ranges, drag excerpts into a contiguous assembly; drag to reorder, remove and undo
- [x] Download versioned JSON edit plan (not rendered video)
- [x] Unit tests for review logic

## Next milestone: Windows technical proof
- [ ] Choose a desktop runtime and local video export engine after a minimal technical test
- [ ] Render three short clips to vertical MP4 with text and audio
- [ ] Validate output and repeated exports on Windows
- [ ] Test handing the finished video to installed LocalSend for delivery to another device
- [ ] Audit licenses of any incorporated components

## Editing MVP (separate full editor after selection)
- [x] Preview the assembled sequence in an independent third player
- [ ] Render selected segments into actual video
- [ ] Split, trim, reorder, ripple delete and undo
- [ ] Save reusable named text and background presets
- [ ] Adjustable safe-zone overlays for Reels, TikTok and Shorts; never bake guides into video
- [ ] Local audio adjustments, project persistence and MP4 export
- [ ] Send completed MP4 to devices on the local network via LocalSend, subject to integration testing

## Maintenance
- Keep the existing comparison workflow and offline behavior working.
- Add reproducible regression tests as editing features are introduced.
- Document supported codecs, known limitations and release changes.
- Review third-party licenses and contributions before distribution.

## Out of scope
Mobile apps, cloud services, accounts, paid AI APIs, project transfer between devices, and professional-scale effects.

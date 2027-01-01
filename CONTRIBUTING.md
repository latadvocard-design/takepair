# Contributing

Use synthetic clips or footage you have permission to share. Avoid private file names, client work and embedded location data in bug reports.

For playback issues, include browser, OS, codec if known, duration, steps, expected behavior and observed behavior. A short reproducible example helps.

## Before proposing changes

- Run `node --test`. Keep both languages up to date.
- Open the demo. Switch languages, seek to a note, step forward, add a note and check the exported time and take.
- Test two short local videos of different durations. Confirm playback stops at the shorter duration and original files remain untouched.
- Confirm canceling a reset preserves notes. Test a malformed video and verify the old comparison remains available.
- Mark in/out, append an A segment followed by B, reorder, delete and undo, then save an edit plan. Confirm output positions are contiguous, duration matches the sum of source intervals and the original videos are unchanged.
- Test narrow screens, keyboard controls, audio selection and offline loading. Keep all selected media on the device.

Potential improvements include manual alignment offsets, more mobile playback tests and an opt-in session import format.

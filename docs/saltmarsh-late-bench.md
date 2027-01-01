# SS-G7 late-game performance bench

This is a headless measurement of the Saltmarsh Shipping Office with a late harbour. It does not change the game.

## How to run it

```
node tools/saltmarsh-late-bench.cjs
```

The bench needs Playwright and a Chromium browser, the same way the other browser checks do. `SS_BENCH_FRAMES` sets the sample length. `SS_BENCH_BOATS` sets how many of each hull the office owns. The default is 150 of each, 600 boats in all.

The tool writes a current `saltmarsh-shipping-save-v1` office from the final-desk preset, sets every hull to that count, opens the real game page, and records `requestAnimationFrame` gaps after a short warmup. It fails if the page throws, if fewer than 600 boats load, or if no frames are timed.

## What one run measured

One headless Chrome run on 2027-01-01, 90 frames after warmup, 150 rowboats, 150 sloops, 150 schooners and 150 barks:

| Size | Boats | Frames | Median | p95 | Max | Mean |
|---|---:|---:|---:|---:|---:|---:|
| 1280x800 | 600 | 90 | 16.7 ms | 16.8 ms | 16.8 ms | 16.67 ms |
| 390x844 | 600 | 90 | 16.7 ms | 16.7 ms | 16.8 ms | 16.67 ms |

Those gaps sit on a 60 Hz frame. The harbour canvas draws at most five hulls of each kind, and the boat list stays four rows, so a 600-boat office does not draw 600 hulls. The boat headings still show the real counts.

This is one machine's headless timing, not a phone playtest. The game files were not edited.

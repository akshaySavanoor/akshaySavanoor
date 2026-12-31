# Local benchmark

Chrome 159.0.8154.112 headless on one Linux host. Twenty synchronous canvas redraws per view including a one-pixel readback after the puzzle sequence. Both use a 1440 × 810 backing surface. No continuous frame loop. Viewport emulation is not mobile hardware.

Width | Median ms | Maximum ms | Single JS heap sample
---|---|---|---
1440 | 16.45 | 27.9 | 7,365,614 bytes
390 | 14.30 | 18.3 | 7,463,873 bytes

396,326 bytes of static files including the 375,260-byte fallback plate. Local budgets for future regression checks are 600 KB total, 35 ms redraw maximum on this host and 16 MB sampled JS heap. Only file size enforced in build. Heap excludes GPU surfaces. No sustained frame rate, physical device, network percentile or Lighthouse claims.

# watches/ — the collection and its bench records

- **`watches.md`** — the index: one table, one row per watch. Nothing else.
- **`<name>.md`** — a per-watch sheet: purchase, photos, condition, arrival
  checklist, test plan, measurements. `emilia.md` is the first one and is the
  model to copy.
- **`images/`** — photos named `<watch>-<view>.jpg`. They are JPEG quality 70
  re-encodes of the ad screenshots; the full-quality originals live outside the
  repo, so re-crop from those rather than from these if you ever need more
  detail.
- **`images/thumbs/`** — one **160×160 thumbnail per watch**, `<name>.jpg`, used
  in the Photo column of the index. Square crop of the dial/case, JPEG quality
  78. A row without a thumbnail shows `—` until a photo exists.

This folder records **watches**, not app **profiles**. Profiles are still only
created by "+ Name Watch" in the app; nothing here is imported automatically.

## Status vocabulary

| Status | Means |
|---|---|
| `ordered` | Won/paid, waiting to ship. Nothing to test yet. |
| `shipped` | In transit, tracking number known. |
| `arrived` | In my hands, not yet on the mic. |
| `on bench` | Under the mic, being measured. |
| `measured` | Has a reading (rate / beat error / amplitude, dial-up + at least one other position). |
| `regulating` | Opened / regulator moved / stud adjusted; re-measuring. |
| `done` | Acceptable and documented. Recording saved, result added to the reference table in `AGENTS.md`. |
| `returned` | Going back to the seller. Reason recorded. |

## Table conventions

- **Numbers are the app's readings**, dial-up unless the Details column says
  otherwise. They come from the reference table in `AGENTS.md`, which stays the
  regression reference — if a watch is re-measured, update both or they drift.
- **Recordings** live in `public/recordings/` and are untracked by git; match
  them by watch name and date. `AGENTS.md` maps each file to its expected result.
- **IDs** are assigned in order and never reused. W1 is the first purchase
  recorded here; W2–W13 were already in the collection, so they are
  alphabetical and have no acquisition date or price (those were never
  recorded). A skipped number (W14) means a watch was evaluated but not
  acquired — it stays out of the ledger by design.
- **A row without a `<name>.md` file** is normal: it means the table row is all
  there is to say for now. Add a sheet when the watch gets photos, a purchase
  story or per-position measurements.

## Reading results by movement type

Notes gathered on this bench (measured numbers and detector details in
`AGENTS.md`). They change what a reading *means*, so they belong next to the
inventory.

- **Pin-lever / cheap movements (EB 8800 and friends):** the unlock→banking
  span is bimodal, so an amplitude readout is honestly **±15°** on a good day.
  A gallop / double beat shows up as a half-period rate (21,600 read on an
  18,000 movement) and ~15 % dropped beats — confirm with a full-rate capture
  before concluding the BPH is wrong. Low amplitude here is real; never trust
  the dashboard's amplitude to ~350°.
- **High-beat (28,800, 36,000):** the failure mode is the pallet filter, not the
  movement. A bare piezo wants 8–13 kHz, not the 4,500 Hz default; a high-beat
  starved at the wrong filter shows ~0.4 beats/s. Try **Calibration & Filter →
  auto filter** first on a new sensor, then read the chosen band.
- **Vintage pocket watches / quiet air-coupled recordings:** clicks can sit
  below the 2 kHz band-pass minimum and be undetectable. Check the high-pass
  too — one quiet clip only appeared at 300 Hz instead of 750 Hz.
- **Anything with a claimed service history:** measure first, trust the claim
  second. A "serviced" watch that reads 20 ms beat error is a mid-adjustment
  sample, not a reference (see the Farren AS1803 07:32 take).

## Adding a watch

1. Append a row to the table in `watches.md`.
2. Copy `emilia.md` to `<name>.md` and fill it in — drop the sections that don't
   apply yet rather than leaving them as filler.
3. Put the photos in `images/` as `<name>-<view>.jpg` (JPEG quality 70 keeps
   them ~10× smaller than the screenshots with the engraving still readable).
4. Add the **thumbnail** `images/thumbs/<name>.jpg` (160×160, quality ~78).
5. Record the take in the Details column whenever you measure, so the rate and
   beat-error numbers in the table stay traceable to a recording.

# watches — what I bought and what it measured

A running ledger of watches I buy — and of the ones already on the bench — from
"ordered" to "measured". Kept in the repo so the purchase, the first bench
numbers and the test plan for each watch live next to the recordings and the app
that produced them.

This file is **not** watch profiles. Profiles are still only created by the
explicit "+ Name Watch" action in the app (see `AGENTS.md` → Product
invariants); nothing here is imported automatically.

Photos live next to this file and are committed with it, so a watch's "as
advertised" state stays attached to the purchase: what was described, what it
measured, and what changed.

## Status vocabulary

| Status | Means |
|---|---|
| `ordered` | Won/paid, waiting to ship. Nothing to test yet. |
| `shipped` | In transit, tracking number known. |
| `arrived` | In my hands, not yet on the mic. |
| `on bench` | Under the mic, being measured. |
| `measured` | Has a first full reading (rate / beat error / amplitude, dial-up + at least one other position). |
| `regulating` | Opened / regulator moved / stud adjusted; re-measuring. |
| `done` | Acceptable and documented. Recording saved, result added to the reference table in `AGENTS.md`. |
| `returned` | Going back to the seller. Reason recorded. |

## Watch inventory

### Incoming purchases

| ID | Watch | Movement / calibre | Nominal BPH | Lift angle | Source | Ordered | Price | Expected | Status | Arrived |
|---|---|---|---|---|---|---|---|---|---|---|
| W1 | Emilia Swiss automatic, ref. 1135 | unknown ébauche — automatic, Incabloc (claim: 15 jewels) | ? (expect 18,000) | ? (start 52°) | ricardo.ch auction | 2026-11-29 | CHF 8.– + shipping | TBD | ordered | — |

### Already recorded (collection before the ledger)

These are the watches the app already has recordings for. IDs were assigned
alphabetically; acquisition dates and prices were never recorded.

| ID | Watch | Calibre | BPH | Rate (s/d) | Beat error (ms) | Recording (take) | Status / notes |
|---|---|---|---|---|---|---|---|
| W2 | Bilat Automatic | — | 28,800 | −274 ± 79 | 3.7 | dial-up 26-11 20:11 | measured |
| W3 | Büren Manual Wind | — | 18,000 | −480 ± 88 | 6.7 | dial-up 26-11 21:23 | measured |
| W4 | Certina Festival | — | 21,600 | +86 ± 15 | 5.1 (offline 2.4) | dial-up 26-11 20:21 | measured; beat-error anchor reads ~2 ms high |
| W5 | Eloga Automatic Monocoque | — | 18,000 | +68 | 3.2 | dial-up 26-11 20:14 | measured |
| W6 | Farren Price DeLuxe | AS 1803 | 18,000 | +256 / −93 / +122 | 1.7 / 2.2 / 23.0 | dial-down 27-11 20:16; dial-up 28-11 06:39; dial-up 28-11 07:32 | measured; 07:32 is a bad mid-adjustment take, not a target |
| W7 | Giroxa Automatic | — | 28,800 | +9 ± 13 | 3.3 | dial-up 26-11 21:27 | measured |
| W8 | Irax EB8800 | EB 8800 | 18,000 | +235 / +287 | 20.7 / 3.4 | dial-down, two takes | measured; pin-lever — amplitude honestly ±15°, gallop signature |
| W9 | Mondaine Automatic | — | 18,000 | −256 | 2.8 (varies a lot) | dial-up 26-11 20:08 | measured; stress case |
| W10 | Pobeda Automatic | — | 18,000 | −87 ± 4 | 2.8 | dial-up 26-11 20:16 | measured; clean 18k reference |
| W11 | Rila Manual Wind | — | 18,000 | −20 ± 50 | 0.5–6.5 | dial-up 26-11 20:45 | measured; rate varies |
| W12 | Watex Automatic | — | 28,800 | −127 ± 7 | 1.7 | dial-up 26-11 21:29 | measured |
| W13 | ZIM 2602 | 2602 | 18,000 | +190 | 9.8 | dial-up 26-11 20h; plus piezo and "codensator" mic takes | measured; piezo take needs the pallet filter at ~10 kHz |

Notes on this table:

- The numbers are copied from the reference table in `AGENTS.md` (dial-up app
  readings unless the recording column says otherwise). **`AGENTS.md` is the
  regression reference**; if a watch is re-measured, update both, or the two
  will drift.
- Exact filenames live in `public/recordings/` and are untracked by git. Match
  by watch name and date; `AGENTS.md` maps each file to its expected result.
- These watches are `measured`, not `done`: per-position data isn't logged in
  this ledger yet. Add a per-watch sheet with the template below when one is
  re-measured, so the position spread lands here too.

## Per-watch sheet

Copy this block under "Details" for each watch (oldest first, or grouped by
status — whichever reads better at the time).

```md
### W1 — <watch name>

- **Movement:** <calibre>, nominal <BPH> bph, lift angle <°>
- **Why I bought it:** <plain-language reason: complication, calibre practice,
  donor, curiosity about a known problem…>
- **Source / seller:** <who>, ordered <YYYY-MM-DD>, <price>
- **Expected arrival:** <YYYY-MM-DD> (tracking: <if any>)
- **Status:** ordered

**On arrival (checklist)**

- [ ] Case, crystal, hands, dial as described — photograph the flaws the seller mentioned
- [ ] Serial / case number noted (compare with seller's claim if service history matters)
- [ ] Winding and setting work; date/quickset works if it has one
- [ ] Running at all — hold it to the ear, then check auto-BPH locks in the app
- [ ] Listen for a **double beat / gallop** (extra trip ~1 in 5 beats) before trusting the rate
- [ ] 24 h on the wrist/table: does it gain or lose about as expected?

**Bench test plan**

- [ ] Dial-up, 5 min settled: rate, beat error, amplitude (`Simulate → Recording`,
      or Live Mic once the watch is on the mic)
- [ ] Other positions: dial-down, 12H, 9H, 3H — via **Positions** tab
- [ ] Record ~60 s, save as `<Watch> <movement> dial-up <date>.ogg`, drop in
      `public/recordings/` (untracked by git — do not delete these as build output)
- [ ] If it is off: regulate, note direction and amount, re-measure same positions
- [ ] If the result is stable and worth keeping, add the row to the reference
      table in `AGENTS.md` (BPH / rate / beat error, dial-up, same mic setup)

**Measurements**

| Date | Position | BPH | Rate (s/d) | Beat error (ms) | Amplitude (°) | Notes |
|---|---|---|---|---|---|---|
| | | | | | | |

**Verdict:** <keep / regulate / service / return / parts> — <why, in plain language>
```

## Details

### W1 — Emilia Swiss automatic, ref. 1135

- **Bought:** ricardo.ch auction, won **2026-11-29** evening, **CHF 8.–**
  (+ shipping, to be confirmed with the seller).
- **Ad title:** "Emilia Uhr Swiss Steel 1135 15 Waterproof".
- **Seller's description:** just **"battery empty"**. That is a layman's
  explanation, not a diagnosis: the watch does not run, and the seller assumes
  any watch that does not run needs a battery. He is not a watch person (the
  back is stamped AUTOMATIC), so the only fact to take from it is
  **"it does not run"** — **expect a non-runner** and budget for a service or a
  dead movement. (The less likely alternative — quartz inside an
  `AUTOMATIC`-stamped case — is still worth one glance, see the checklist.)

**Photos (from the ad)**

| Dial | Caseback |
|---|---|
| ![Dial: gold applied numerals, EMILIA script, moisture-spotted](ad-1-dial.jpg) | ![Caseback: NON MAGNETIC INCABLOC AUTOMATIC WATERPROOF, STAINLESS STEEL 1135 15](ad-2-caseback.jpg) |

| Side | Three-quarter |
|---|---|
| ![Side: case profile and crown](ad-3-side.jpg) | ![Three-quarter view on the expansion bracelet](ad-4-three-quarter.jpg) |

![Caseback engraving, rotated and enlarged 2x](caseback-engraving-2x.jpg)

*Caseback engraving, rotated and enlarged 2× so the text is legible.*

**What the photos show**

- Steel-cased, no date, no small-seconds subdial; centre sweep seconds. Silver/
  white dial with gold applied numerals at 12-2-4-6-8-10 and gold baton markers;
  gold dauphine hour/minute hands. **EMILIA** in a script logo under 12.
- Dial is **heavily spotted / mottled** — that is moisture and patina, not a
  desirable "tropical" patina. Small printed text at 6 o'clock is unreadable in
  the photos (check with a loupe; likely `SWISS MADE`, possibly `AUTOMATIC`).
- Domed acrylic crystal, deeply scratched. Case shows edge wear; the lugs
  reflect a lighter tone than the caseback, so **confirm solid steel vs. plated**
  when it's in hand (caseback is stamped `STAINLESS STEEL`).
- Caseback, legible once enlarged: ring reads
  `NON MAGNETIC · INCABLOC · AUTOMATIC · WATERPROOF`, centre reads
  `STAINLESS STEEL / 1135 15`.
- On a period **chrome-plated expansion (stretch) bracelet** with a stamped
  clasp logo. Expansion bracelets are scratch factories against a steel back.

**Identity — what is confirmed and what isn't**

- **Confirmed from the caseback:** automatic, Incabloc, non-magnetic,
  stainless-steel back. The **15-jewel** count is the seller's reading of the
  `15` after the reference (the ring text does not state it) — verify by
  counting jewel settings once the back is off.
- **`1135` is the case reference, not the calibre.** The only calibre sold as
  "1135" today is a Ronda **quartz**, which cannot be this watch. So the
  ébauche is unidentified until the back comes off; look for a stamp under the
  balance (AS, FHF, ETA, Peseux, Unitas…).
- **Nominal BPH: unconfirmed.** Swiss automatics of this generation ran
  overwhelmingly at **18,000 bph (2.5 Hz)**, usually with a bumper rotor; some
  ran 19,800. Start the app in **auto BPH** and accept whatever it settles on —
  if it locks 19,800, that is a real answer, not an error.
- **Lift angle: unconfirmed.** Start at the app default 52°; only change it
  once the calibre is known.
- The `WATERPROOF` / `NON MAGNETIC` wording is period marketing. On a
  ~60-year-old watch the **"waterproof" claim is void** — assume dead gaskets,
  no water, no swimming, and don't pressure-test it.

**Why I bought it:** cheap Swiss automatic to practise the parts of the hobby
that aren't regulating — identifying an unknown ébauche, judging moisture
damage, and finding out what a total-unknown automatic does on the bench. The
seller calls it "battery empty", so it may well be a paperweight; at CHF 8 that
is an acceptable gamble, and the "it runs and keeps rough time" bar is a good
outcome.

**If it does not run — likely causes, cheapest first**

1. **Never wound / no hand-winding.** Check whether the crown has a winding
   position at all: some early automatics only set the time. If it will not
   wind, rock it side to side for a minute (or use a winder) before concluding
   anything — a bumper that has sat still is not the same as a dead movement.
2. **Gummed lubricant.** The classic. A watch left 30 years may simply be
   stuck; it will usually run after a clean, and not before. A few minutes of
   testing is fine, hours of running dry wears pivots.
3. **Balance pivot broken or bent, or hairspring tangled.** A balance that does
   not move at all when the watch is rocked points here, or to a jammed train.
   Visible under a loupe; **do not force it** — a bent pivot gets worse.
4. **Broken or slipping mainspring.** Runs a few minutes, then stops; or stops
   again shortly after each wind.
5. **Bumper/rotor detached or worn.** It runs when hand-wound but never
   self-winds: wind it, leave it still for a day, see whether it stopped.
6. **Water/rust.** The dial spotting says moisture got in. Rust on the train,
   balance or keyless works is the case where the honest verdict is "parts".

**On arrival (checklist)**

- [ ] Photograph as received (dial stains, crystal scratches, case edges) so
      "as described" can be compared with the ad
- [ ] Does it run at all? Shake it, then hold it to the ear; note whether a
      bumper swings and clicks or a rotor spins freely
- [ ] **Do not force anything**: if the crown feels stiff or the movement is
      seized, stop — running a dry movement wears pivots
- [ ] Confirm it is really mechanical: the back says `AUTOMATIC` / `INCABLOC`,
      but the seller said "battery empty". A balance that oscillates when the
      watch is rocked is the proof. A battery bay would mean a quartz movement
      in an `AUTOMATIC`-stamped caseback — very unlikely at this age/price, but
      worth ruling out before spending bench time on it.
- [ ] Back off (or back photo): look for rust, green verdigris or water
      staining. The dial spotting already says moisture got in, so this is the
      likely verdict point
- [ ] Note the calibre stamp under the balance — that is the movement's real
      identity; record it in this sheet
- [ ] Incabloc springs present and intact at both ends of the balance
- [ ] Case, crystal, hands, crown as described; measure case diameter and lug
      width (for a strap later)
- [ ] Expansion bracelet: spring links and clasp logo; expect it to have
      polished a ring into the caseback
- [ ] Listen for a **gallop / double beat** before trusting any rate

**Bench test plan (automatic-specific)**

- [ ] **Fully wound first.** Automatic rate depends on wind state; compare runs
      at the same wind state or the numbers mean nothing. Hand-wind if the
      movement allows, otherwise wear/rock it until the bumper stops swinging
      freely.
- [ ] **If it will not start at all**, this stops being a timegrapher question.
      Check balance freedom with a light breath of air (never force the balance),
      then decide: service, or leave it as a non-runner. Record "does not run" as
      the verdict instead of chasing numbers the movement cannot give.
- [ ] Dial-up, 5 min settled: rate, beat error, amplitude. Then **dial-up again
      10 min later**: a dirty movement's rate *wanders* between readings in the
      same position; a merely out-of-adjustment one is consistent. Wandering
      means service, not regulation.
- [ ] Positions: dial-up and dial-down first (the pair that exposes a bent
      pivot or a bad balance), then 12H / 9H / 3H in the **Positions** tab. On
      an unknown watch the *spread* is the diagnostic: a clean watch sits
      within tens of s/d across positions, a gummed one can swing hundreds.
- [ ] Amplitude: a bumper automatic reads lower and more variable than a modern
      full rotor; read the `±` figure and don't chase the number. (No forcing
      it to ~350° — see the pin-lever note in `AGENTS.md`.)
- [ ] 60 s recording → `public/recordings/Emilia 1135 dial-up <date>.ogg`
  - Watch out for **winding noise**: a swinging bumper or a rotor can put extra
    clicks into the mic. If the detected rate jumps or the beat count looks
    wrong, re-measure on a soft cushion with the mic clear of the bracelet.
- [ ] If it measures stably, decide: regulate (note direction/amount, re-measure
      same position) or leave it — and add the row to the reference table in
      `AGENTS.md` only once it is stable.

**Measurements**

| Date | Position | BPH | Rate (s/d) | Beat error (ms) | Amplitude (°) | Notes |
|---|---|---|---|---|---|---|
| | | | | | | |

**Verdict:** — (pending arrival)

**Open loose ends:** shipping cost / tracking from the seller; whether it is
really mechanical (the "battery empty" note); the calibre stamp and the dial
text at 6 o'clock.

## What to expect per movement type

Notes gathered on this bench (details and measured numbers in `AGENTS.md`).
They change what a reading *means*, so they belong next to the purchase.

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

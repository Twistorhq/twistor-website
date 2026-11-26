# TW-1366 QA evidence: isometric demo rebuilds

Prepared by Twistor Holdings LLC

## What changed
Media only. No markup, copy, or style files were touched. The eight demo
slots in public/demos/ were replaced with isometric diorama films rebuilt
on the house motlab lane, and a poster frame was added per slot (the page
already supports posters; until now every slot showed black until play).

## Old to new mapping (all slots: homepage, The Lineup, 1920x1080, 30 fps)
| slot | old film | old dur | new film | new dur | audio |
|---|---|---|---|---|---|
| trades | TW-1212 narrated walkthrough | 131.5s | iso diorama: missed call, text back, dispatch board | 128.0s | none (silent) |
| social | TW-1212 narrated walkthrough | 119.4s | iso diorama: doorsteps, ID check, meetup plaza | 118.0s | none (silent) |
| tori | TW-1212 narrated walkthrough | 130.4s | iso diorama: calls land on the desk, week books up | 128.0s | none (silent) |
| clips | TW-1212 narrated walkthrough | 128.0s | iso diorama: long film cut into captioned clips | 126.0s | none (silent) |
| 4szns | TW-1212 narrated walkthrough | 119.6s | iso diorama: tracked possession on the court | 118.0s | none (silent) |
| our-lgcy | TW-1212 narrated walkthrough | 131.9s | iso diorama: records link into the family tree | 130.0s | none (silent) |
| data | TW-1212 narrated walkthrough | 119.0s | iso diorama: tokens pass bronze/silver/gold gates | 118.0s | none (silent) |
| cinematic | TW-1212 narrated walkthrough | 126.9s | iso diorama: miniature film set, contact sheet | 124.0s | none (silent) |

BEHAVIOR CHANGE TO NOTE: the old films carry narrated audio (H.264 + AAC);
the new films are silent motion pieces with burned-in caption lines, per
the TW-1364 isometric pattern. The page's captions track element finds no
.vtt files (none existed before either).

## Verification (motlab verify on every render)
All 8: h264, 1920x1080, exact frame counts at 30 fps, full decode PASS
(-xerror clean), audio NONE (stated, not hidden). Durations in the table.

## Evidence in this folder
- before/<slug>.jpg: frame at 45s from each OLD film.
- after/<slug>-45s.png: frame at 45s from each NEW film.
- posters/<slug>.jpg: the poster frame shipped per slot.
- site-after-desktop.png / site-after-phone.png: fresh worktree build,
  agent-eyes clean (no page errors, no console errors, no server errors,
  no horizontal scroll at 1440 or 390).
- lineup-after-desktop.png / lineup-after-phone.png: the products section
  of the fresh build with posters rendering in the slots.

## Honest limits
- The main checkout's dist/ is stale (Nov 16, predates the current
  index.astro and contains no products section), so no fair site-level
  before screenshot exists locally; before evidence is film frames.
- Renders are software (SwiftShader) motlab renders on this sandbox,
  not GPU renders.
- Out of scope and untouched: public/cinematic/media/c/*.mp4 ambient
  scroll clips (not demo slots), the teaser queue, and all social cuts.

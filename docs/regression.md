# Bitbloom regression matrix

The public entry point is the [course map](https://mrmguy7-max.github.io/bitbloom/). A returning reader should be able to keep a saved lesson, unfinished quiz or revealed card while the order and number of lessons change.

## Run the checks

Use a full Git checkout that includes [the 18-lesson baseline](https://github.com/mrmguy7-max/bitbloom/commit/86e2b1ef9c4457add82d114fe7814f7c28a90537), Node 24 and Playwright 1.62.1. The browser tests start their own loopback servers. No credentials, external integrations or personal browser profiles are involved.

```sh
node tests/circuits.cjs
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx playwright install --with-deps chromium webkit
node tests/ci.cjs
```

The same runner accepts `android`, `desktop`, `tablet` or `webkit` to run a single group. Set `CHROMIUM_PATH` or `WEBKIT_PATH` to select a compatible installed executable. CI uses full Git history, read-only contents access and temporary browser profiles. A failed group exits nonzero. The checks themselves do not deploy anything.

## Reader journeys

| Area | Coverage | Tests |
| --- | --- | --- |
| First visit | Open the root, expand and collapse the outline, try each unit, start the first lesson, follow all 52 in order, go backward across old/new boundaries and finish at review. Check continued access to the 13 original demos. | `course_flow.cjs` |
| Questions | In full walks, select all 104 correct answers through the UI, compare feedback and buttons with their intended lesson, make a deliberate mistake and retry it. Confirm question slots, completion and restart. | `course_flow.cjs`, `study.cjs` |
| New diagrams and controls | Exercise every selector option, slider endpoints, stepper limits, hints, resets, clock edges, probes and supplied solutions. Verify meter text, accessible descriptions, button state, touch-target sizes, SVG text bounds and overflow. Check the three fault cases and both CMOS states. | `interactions.cjs`, `circuit_cases.cjs` |
| Calculations | Check 11,343 control combinations with initial memory for valid results and solve every challenge. Cross-check selected formulas with independent values or invariants, including current balance, RC limits, RMS integration, holding and switching boundaries, truth tables, power balance and binary history. | `circuits.cjs` |
| Peer controls | Verify search by term, lesson and note, glossary links, word ratings, all 10 unit scopes, completed and bookmarked filters, due and missed items, replacing or resuming a round, editing and clearing notes and bookmarks, read/unread, appearance, motion and invalid imports. | `study.cjs` |
| Keyboard | Traverse an exercise by Tab, Space and Enter, check focus is visible, open related reading, close a note with Escape and run all new experiments by keyboard in desktop Chromium. | `study.cjs`, `interactions.cjs` |
| Storage | Inject a quota failure on the second write and compare the two stored records with the last good pair. Corrupt only the supplemental record and check that the readable original is available without overwriting either record. | `study.cjs` |
| Upgrade and rollback | Serve actual files from the original commit with `git show`, then change the bytes behind the same port, path, storage origin and service worker scope. Exercise real controller changes. Run 18 → 52 → 18 → 52 → 18 → 52. Also test a missing new asset during installation in Chromium. | `upgrade.cjs`, `site.cjs` |
| Offline and startup | Validate manifest identity, scope, icon sizes and the 25-file cache and key assets. Close pages, disconnect the origin, reopen the root and a lesson link, resume a quiz, verify notes, change card state and exercise circuits. Verify the two labeled original downloads are in cache. Reopen the same temporary disk profile in a fresh Chromium process offline. | `offline.cjs`, `restart.cjs` |
| Installation help | Simulate accepted, dismissed, rejected, legacy and unresolved prompts, installation events and standalone display changes, including short screens. | `install_flow.cjs` via `offline.cjs` |

## Screen and engine matrix

The cloud verification used Chromium 158 and WebKit 26.5 in Playwright. The sizes below are CSS pixels.

| Profile | Mode | Checks |
| --- | --- | --- |
| Android-sized 360 × 800 | Chromium touch, daylight | Full path and all questions, every new control, study tools, keyboard focus, storage, update, rollback, offline. |
| Narrow 320 × 568 | Chromium touch, moonlight, largest serif setting | Every new control, all challenges, labels, overflow and touch targets. |
| Tablet 768 × 1024 | Chromium touch and WebKit | All new controls in Chromium and a full reader walk with selected quizzes. WebKit offline starts and progress. |
| Desktop 1280 × 800 | Chromium mouse and keyboard, WebKit | Full path and all questions in Chromium, both themes, every new control, storage and study tools. Both engines restore an old unfinished card round through repeated rollbacks. |
| iPhone-sized 390 × 844 | WebKit touch, daylight and moonlight | Full path and all questions, every new control, study tools, update, rollback and offline. |

The installation test also exercises four Chromium profiles with synthetic installation events. During visual review, check the portrait map, selected chips, text at the largest setting, readouts while scrolling, diode polarity, switch contacts, board strips and output paths. These checks caught a label crossing a wire, an incomplete gate symbol and a resistor lead that appeared to touch the wrong strip. The controls now hold their width when selected, and readings stay with the controls on short screens.

## Identity and recovery contract

- The original `course.js` content is pinned by digest. Original lesson IDs 1–18, quiz slots 0–1 and glossary slots 0–109 keep their meanings. New IDs 19–52 are separate from their display ranks. The reading sequence lives in `outline` in `app.js`.
- The app has one study record, one set of controls and one JSON backup. The original edition rewrites the record it understands on every launch. To survive rollback, the current reader writes original-compatible data to `bitbloom.study.v1` and the additions to `bitbloom.study.additions.v1`. A round containing new entries stays with those additions. The original release can show only its own material. Reopening the expanded edition merges the records.
- The browser tests compare all old lessons and terms. They resume **How attention finds the key** at the visible heading **Order changes meaning**, check the exact quiz beginning “You exchange just the two colors…” and the **Attention** definition, rating, completion, note, pin, preferences and active session. They also restore **Which switch owns X?**, a **MOSFET** rating and an unfinished new quiz. Old and expanded backups are exported and restored through the interface.
- Reading progress uses the original fractional scroll field. Tests assert the named passage is actually in view after returning at the same viewport and reading settings. Different fonts or screen sizes can reflow a page. There is no account sync or coordination of simultaneous writes from separate windows. Preserve a backup before switching devices or editions.
- These are browser-engine and layout tests. They do not certify a physical handset, an OS-level home-screen install, screen-reader speech, cache retention under storage pressure or real circuit behavior. WebKit offline tests disconnect the test origin. Chromium also enables browser offline mode. Source links require connectivity. The interactive models are teaching examples with stated simplifying assumptions.

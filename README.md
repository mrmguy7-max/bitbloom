# Bitbloom

[Open the pocket course](https://mrmguy7-max.github.io/bitbloom/)

A signal can tell you whether a ferry is running. How can two voltages carry that message, and how do enough of those signals turn into a machine that learns from examples? Follow the same path from a switch to a circuit, a stored bit, a program, a neural network and a language model.

The web edition has **10 units, 52 lessons, 47 interactive demonstrations, 104 quiz questions and 178 glossary cards**. The original AI material is retained. The 34 added lessons include original diagrams and activities inspired by topics in Forrest M. Mims III’s [*Getting Started in Electronics*](https://forrestmims.org/publications/). No equipment is needed.

- [Start with a two-state signal](https://mrmguy7-max.github.io/bitbloom/#lesson/1)
- [Predict a voltage and read the resulting bit](https://mrmguy7-max.github.io/bitbloom/#lesson/34)
- [Record daylight as a sequence of bits](https://mrmguy7-max.github.io/bitbloom/#lesson/46)
- [Continue into learning from examples](https://mrmguy7-max.github.io/bitbloom/#lesson/4)
- [See the topic and diagram map](docs/coverage.md)

## Read on a phone

1. Open the [site](https://mrmguy7-max.github.io/bitbloom/) in Chrome on Android or Safari on iPhone. If you used the prior release, stay in that same browser and profile. Save a backup in Settings first.
2. On Android, use **Install app** or **Add to Home screen** in the Chrome menu when offered. On iPhone, use **Share → Add to Home Screen**. Leave **Open as Web App** enabled if shown.
3. Launch the installed copy once online. Open Settings and look for **Ready for offline reading**. Close and reopen the app in airplane mode to confirm. The course also works in the browser after caching. External reading links require a connection.
4. If a previously cached copy still shows 18 lessons, let the online update finish, close all Bitbloom windows and reopen. Keep site data intact.

The downloadable [EPUB](Bitbloom.epub) and [single HTML file](Bitbloom.html) are the original **18-lesson snapshots**. The full 52-lesson course, updated order and interactive electronics are in the hosted and installed web edition. The single file needs a browser that permits JavaScript. A phone’s file preview may block it.

## Study at your own pace

Use Learn to resume or choose a unit, the pencil to write a note, and the bookmark to save a lesson. A quiz explains each answer. Practice can focus on a unit, completed lessons, bookmarks, missed questions or due cards. **Again** makes a card due now. **Got it** increases its review interval, up to 60 days. The term of the day uses your local date.

Progress stays on this device in this browser profile. Different browsers or separate installations can have independent storage. Use **Settings → Save backup** to keep your notes, practice round, ratings and progress together. Use **Restore backup** in the current web edition to move them. Restoring replaces the current record. Clearing site data can erase progress and the offline cache. Keep private backup files out of the repository.

## Run and maintain

Serve this directory over HTTPS or localhost. For a quick local preview, run `python3 -m http.server 8000` here and open <http://localhost:8000/>. No build, API key, remote font request or tracking code is needed. All interactive calculations run on the device.

- `course.js` and `labs.js` contain the original course. `electronics/` contains the new lesson text, numerical models and SVG figures rendered in the same reader.
- `app.js` defines reading order separately from permanent link and storage IDs. Never insert new items into the original lesson, question or card slots. Preserve the two original quiz slots for each lesson. See [regression checks](docs/regression.md).
- `manifest.webmanifest` and `sw.js` use relative URLs. Keep the asset list complete and change the cache version whenever a cached resource changes.
- DM Sans, Lora and Fraunces are supplied with their SIL Open Font License notices. Bitbloom’s icon, illustrations and circuit drawings were made for this course.

Run the calculation and identity checks with `node tests/circuits.cjs`. The [browser matrix and setup](docs/regression.md) cover new and returning readers, offline starts, installation prompts, backups and same-origin upgrades and rollbacks.

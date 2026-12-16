# Bitbloom
A self-contained pocket course in AI. Read 18 lessons, try 13 small experiments, answer 36 questions and review 110 glossary cards. The course reflects the supplied guide dated December 16, 2026. Technical references appear in each lesson.

## Read on a phone
Open Bitbloom.epub in a compatible book reader. Or open the single-file Bitbloom.html in a full browser with JavaScript enabled. A phone file preview may block scripts. The hosted site is the best option for the interactive app.

## Host as a web app
This archive is ready to serve from a directory or GitHub Pages. Extract into a new repository, keep index.html at the root, then enable Pages from that branch and root directory. No package manager, API keys, server, tracking or external fonts are needed. Keep the repository and deployment private if that is your intention. A public Pages site is visible to anyone. The manifest and service worker use relative URLs. The worker needs HTTPS or localhost. For development, run python3 -m http.server 8000 in the extracted folder and open http://localhost:8000.

On iPhone open in Safari and use Share, then Add to Home Screen. On Android use Chrome's Install app or Add to Home screen. Open the installed copy once online. Look for the offline status under the settings sliders and try airplane mode. Some hosting providers, private-site gateways and browsers restrict service workers. The downloadable book and single HTML file work independently of the worker.

## Records
Progress, unfinished rounds, bookmarks, self-ratings and notes stay in browser local storage. Use Settings to save a JSON backup and review it before restoring on a different installation. Clearing browser storage can erase it. External lesson citations need internet. No private notes are included in this distribution.

## Files
- index.html, app.js, style.css, labs.js and course.js make up the web edition.
- sw.js and manifest.webmanifest support installation and offline caching.
- app icons, the robot, cover and illustrations are original to this guide.
- DM Sans, Lora and Fraunces are included with their respective SIL Open Font License files.
- Bitbloom.html and Bitbloom.epub are standalone snapshots of this edition. When making changes, regenerate those snapshots and update the cache version and file list in sw.js. The word of the day uses your local date. A correct flashcard self-rating increases its interval up to 60 days. Missed quizzes and due cards are separately available in Practice.


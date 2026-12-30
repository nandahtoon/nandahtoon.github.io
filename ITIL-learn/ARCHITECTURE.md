# ITIL Learn architecture

A build-free, offline-first static learning app. The public edition contains original bilingual instructional content, not official textbook or exam-bank material.

## File ownership

| Area | Files |
|---|---|
| Content and syllabus metadata | `data.js`, `syllabus.js`, `coverage.js`, `visual-data.js` |
| Local state and compatibility | `state.js` |
| Shared DOM and translation | `ui.js`, `style.css`, `theme.js` |
| Study experience | `home.js`, `study.js`, `syllabus-view.js`, `coverage-view.js`, `training.js`, `modes.js`, `memory.js`, `visual-lessons.js`, `visual-diagram.js`, `visual.css` |
| Practice and assessment | `flashcards.js`, `practice.js`, `exam.js`, `exam-view.js` |
| Progress and backups | `progress.js` |
| App composition | `app.js` |
| Offline/install/update | `pwa.js`, `sw.js`, `manifest.webmanifest` |

## Startup and persistence

The HTML loads classic scripts in dependency order: content, validation/feature declarations, state restoration, shared UI, feature renderers, PWA, and lastly app composition. Feature declarations don't start rendering at import time. The app keeps the original browser-local storage key and backup format; public learning progress stays on this device. There are no runtime network dependencies for the study experience after installation.

Maintain the same script order in HTML and complete module coverage in both offline shell declarations. On changes to the offline shell, advance both cache versions together. Do not clear existing learner storage during upgrades. A timed practice must retain its deadline and selections.

## Quality gates

- `node .github/scripts/learning_structure.cjs`: dependency order, duplicate globals, syntax, loaded module completeness and synchronized precache/readiness.
- `python .github/scripts/learning_browser.py`: responsive EN/MM UI, layout geometry, navigation, topic/syllabus/recap progression, ratings, quiz/exam, review gaps, history migration, backup, offline installation and restoration.
- Existing syllabus and content validators: 95 criterion IDs, 98 original topics/questions, 10 training modules and 34 factual practice names.

Maintain the public/private boundary. Structural and browser checks do not establish exam readiness or replace human content review.
Visual presentations use original inline SVG concept symbols and CSS layout connectors, without remote assets. Focus view is transient presentation UI; a validated stable slide ID is saved with local progress and restored by backup/import/reset. It is a navigation bookmark, not scored learner evidence. Keyboard navigation is scoped to the visual view and does not intercept exam, dialog or form controls.

### Icon action primitives
`actionButton(kind, label, handler, className)` and `setActionIcon` in `ui.js` render original SVG paths, preserve localized accessible names/title, and use 44px targets. Use text for answers, objective/slide cards, counts, non-obvious ratings/filters and destructive/submit decisions. Navigation and ordinary actions are icon-first; language shows its active code. The presentation toolbar uses the same primitives.

### Visual objective coverage
The deck contains 36 independent bilingual presentations, exactly one primary mapping per each of the 95 verified syllabus objectives, grouped by the 10 existing training modules. `objectives` are primary instructional links, not evidence of mastery or official slides. `visualObjectiveIds`, `visualMappedCount`, module filter, exact objective search and node/recall view share those IDs. Bookmark IDs remain stable across reordering; mapped objective links open the full existing unit without marking it remembered. All 143 unique visual terms have semantic SVG paths.

### Notebook reader
`book.js` and `book.css` render the existing 95 original objective notes in training-module order, with separate recall and visual cues. The stable `bookObjectiveId` is validated, persisted and exported using the existing state key. A page turn is only navigation; no recall or exam record is modified. Desktop uses a two-leaf spread, narrow screens a continuous single leaf, and reduced-motion mode disables the turn animation. Both assets are in the offline shell.

V21 places an illustrated notebook cover at the top of Home and Learn, provides a direct #notebook link with active exam guard, and uses bounded horizontal touch turns plus accessible arrows/keyboard. The reader keeps its validated bookmark and existing local state unchanged. The physical binding and warm paper style adapt to dark and light modes; reduced motion remains respected.

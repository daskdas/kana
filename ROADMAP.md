# Hibi roadmap

## Implementation review

The editable baseline is `hibi.html` revision 39. The older Kana Desk `index.html` and standalone demos are separate. No deployment or backend was reviewed. The baseline supports mixed Hiragana and Katakana, row and word selection, immediate typed feedback, missed-card reinforcement, answer reveal, an optional reference, combos and optional chimes, font and theme settings, browser pronunciation, and a fixed Basic Hiragana Time Trial with a local best. Settings use localStorage. Main practice keeps its score and retry state in memory. Separate audio demos do not constitute a reliable production library.

| Area | Reuse | Limitation |
| --- | --- | --- |
| Material | Kana groups, reading aliases, script conversion, vocabulary levels and themes | Inline tuples use different identity conventions. Word keys derive from level and index, with no stable sense identifiers or gloss fields. Reordering content or combining data needs a migration map. |
| Practice | Current card display, answer validation, selection resolver, feedback, pronunciation toggle and themes | Drill lifecycle, DOM handlers and retry queue are coupled. Time Trial tracks a separate session and cannot describe delayed retention. |
| Selection | Script/category controls and reusable row groupings | Saved rows represent whole groups. Individual chart selection needs a richer shared model. |
| Storage | Existing preferences and personal bests | No durable per-item evidence. Storage errors are largely silent. File-origin browser persistence can vary. |
| Audio | Optional playback hook for future verified local assets | Device voices vary. Streaming audition and synthetic demos are experiments. Release audio needs quality, licence, attribution, size and mobile playback checks. |

## This iteration · exploratory

The separate learning preview implements hands-free and interactive Quick Recall and a Progress tab with illustrative kana history, recent practice and a targeted Classic review. Changes to the working build are pending product review. The prototype deliberately avoids a scheduler, mastery scoring and persistent history.

## Prioritised development

1. **Confirm the selection and timing experience.** Compare material-first with a mode-first shortcut and test one shared configuration. Try hands-free pacing on phone and desktop, self-rating on reveal and missed-item replay. Keep Classic endless and offer a quiet option for combo visuals independently of chimes. Keep the current row picker. Test whether Progress helps learners understand what to review and enter targeted practice.
2. **Establish content IDs before recording history.** Use explicit immutable IDs, such as `kana:hira:306c` and `kana:kata:30cc`, and opaque assigned vocabulary IDs with independent sense and reading fields. Publish a versioned catalogue with script, display form, reading, accepted answers, groups, optional gloss/audio, and provenance. Carry stable IDs through deck, recap and review flows. Map legacy row and word keys once, testing reordered material and preserving unknown selections until resolved.
3. **Add local evidence and backups together.** Keep compact preferences in localStorage. Use IndexedDB for versioned session and item-event stores. Event fields include unique event/session IDs, item ID, catalogue revision, mode, task, evidence type, outcome, attempt index, timestamp, and optional active elapsed time. Record first-try recall, recognition, self-report, listening and exposure distinctly. Write the event and its derived summary in one transaction and make repeat writes idempotent by event ID. Derive first-try accuracy, within-task latency and delayed recall independently. Include versioned export and validated import early, with a preview, explicit reset, migration and rollback tests, and visible fallback for unavailable storage. Explain browser-local storage, loss on clearing it, and manual cross-device transfer. Optional cloud sync is a later convenience.
4. **Build a real review loop.** Validate chart states using delayed recall and readable reasons, never a permanent unlock or precise mastery percentage. Compare a simple, transparent interval policy with a proven scheduler on real Hibi recall data before committing. Keep successful same-session repeats and self-ratings distinct from delayed independent recalls. Start with small opt-in daily reviews and a short welcome-back refresh. Continue to allow unrestricted practice.
5. **Expand only where the task differs.** Keep existing Time Trial and group timed challenges under one entry if Blitz earns a distinct use case. Time Trial fixes the set; Blitz fixes the duration. Prototype Match for difficult visual contrasts and touch use, scoring recognition separately. Progress from characters through words to contextual phrases and passages with verified glosses. Listening depends on verified, reliably hosted native or generated audio. Keep Kanji exploratory until content, reading and component data are ready. Maintain freely accessible learning and preserve eligibility for optional financial support.

## Decisions to validate

- Is hands-free most useful as a short, curated round or a continuous session? Do longer words need more time without requiring a different global setting?
- Does the learner prefer rating after reveal, or a faster self-check with one optional tap? Are replay, pause and untimed controls easy to find with touch and assistive technology?
- Is inline history easy to find on phones? Would Progress review benefit from a finite recap?
- How should multiple accepted readings and visually confusable kana be represented? Which provenance and licence gaps block new glosses or audio?
- How much delayed practice is needed before suggesting familiarity? What feedback is useful after long inactivity without creating a backlog?

Outstanding baseline work includes verifying the textbook font slot, reviewing educational provenance and publishing Sources & Licences. Maintain the current identity and mobile behaviour, keep dependencies light, and seek design approval before integrating or deploying experiments.

## Kanji Phase 1 preview

Implemented locally: themed starter pack, sorting by newspaper frequency and browsing by school grade, independent selection, character details, and short rounds for character meaning, contextual word reading, and word meaning. Review and deploy separately. Guided learning, documented JLPT estimates, spaced repetition, stroke diagrams and handwriting remain planned. See [data maintenance](DATA.md) and [dataset notices](THIRD_PARTY_NOTICES.md#kanji-phase-1).

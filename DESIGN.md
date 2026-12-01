# Hibi design

Implementation reference is [hibi.html, revision 39](https://chatgpt.com/library?file_id=libfile_973a2de4997c8191a0ced9a1af59b57b&account_id=personal). The original typography audit used revision 12. The earlier Kana Desk index and standalone experiments are separate baselines.

## Visual identity and palette

The current Hibi HTML header uses the supplied original serif wordmark, its plum first-i dot and offset muted-red sun, followed by outlined bold 日々 on a transparent background. The header artwork is self-contained. A neutral sheet contains the interface over CSS gradient artwork with a small red disc, muted colour fields and repeating diagonal texture. Both themes derive from CSS. No background image file is loaded by the prototype.

| CSS role | Light | Dark |
| --- | --- | --- |
| Page sheet | `#f1f0ec` | `#1b1b1b` |
| Panel | `#fffefa` | `#292929` |
| Primary text | `#252525` | `#f4f2ed` |
| Secondary text | `#555555` | `#c7c3bd` |
| Border | `#c2c0ba` | `#595959` |
| Interaction accent | `#333333` | `#eeeae0` |
| Text on accent | `#ffffff` | `#202020` |
| Selected tint | `#e5e3dd` | `#3b3a38` |
| Error | `#a03928` | `#ffab98` |
| Script badge | `#a53d2d` with white text | `#a53d2d` with white text |
| Practice button | `#a53d2d` with white text | `#a53d2d` with `#f4f2ed` tab text |
| Outer background base | `#d8c9a9` | `#282522` |

Theme initially follows the system preference and can be changed and saved. Secondary palette and navigation experiments live in the separate [palette preview](https://chatgpt.com/library?file_id=libfile_2d49f182203c8191925ad4469f10c913&account_id=personal) and [tab concepts](https://chatgpt.com/library?file_id=libfile_90ce9f81496c8191b35965aa6ab67049&account_id=personal). Keep decisions about adopting those concepts in this document.

## Typography

| Role | Stack in order | Implementation |
| --- | --- | --- |
| UI and rōmaji | `system-ui, sans-serif` | Local browser and OS selection |
| Headings | `Georgia, serif` | Locally installed Georgia where available |
| Gothic / Screen | Noto Sans JP → Hiragino Sans → Meiryo → `sans-serif` | Default picker option. Noto Sans JP requested at weight 600 |
| Kyōkasho / Textbook | Zen Kyokasho New → Klee One → `serif` | Zen requested at 400 and 700. Klee One appears only as a local fallback |
| Minchō / Print | Noto Serif JP → Hiragino Mincho ProN → Yu Mincho → `serif` | Noto Serif JP requested at weight 600 |

The picker applies to the kana grid, script badge and practice prompt, with independent samples for each option. The reference entries inherit the body stack. Main practice glyphs and specimens request weight 600. Japanese language markers are present on the primary glyphs and previews. No local font files or local `@font-face` rules are present. The runtime audit and recommendation for the textbook slot are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md#typography-verification).

## Components and responsive behaviour

- Setup uses two underlined script tabs, three expandable category cards with Select all / Clear all buttons and checkbox columns, a selected-kana count and three radio-card font previews. The practice button sits beside the count and can wrap.
- Practice uses a large kana prompt, answer field and Check button, status feedback, a show-answer and next-action control, first-try tally and optional, collapsible kana reference. Keyboard controls include arrow/Home/End navigation for both tab groups and Space submission when the answer field is outside IME composition.
- The app sheet is capped at 960 px with fluid outer and inner padding. The kana grid auto-fills columns with CSS minimum widths of 58 px on narrow layouts and 74 px from 651 px. Category headers tighten at 400 px and row text has an additional rule at 350 px.
- At 650 px and below, practice hides the header and drill heading, respects safe-area insets and sizes the prompt using the visible viewport height as the keyboard changes it. A short-landscape rule reduces the prompt further. The code applies visible focus styles and 44 px minimum heights to buttons and summaries.
- The optional `#previews` debug view embeds the same page at 390 px and 1100 px.

Before a design changes, review kana glyph shapes across devices, keyboard and touch use, light/dark contrast and rendering with web fonts unavailable. Record the decision here with its status and rationale.

The header logo uses plum lettering (#4A3342) and a muted red sun (#AD6464) in light mode. Dark mode uses ivory lettering (#F8EEE2) and a lighter rose sun (#E69D98).

The header has no divider. Its 44 px theme button shows a filled crescent to switch to dark mode and an outlined sun to switch to light mode. The accessible name and tooltip describe the action.

The selection summary shows the number selected out of the full script inventory. The rounded-square theme control uses a 10 px corner radius and the standard border token.

Kana categories are expandable cards on mobile and desktop. The header keeps the selected/available count and a category-level bulk action visible while collapsed. Cards can open independently. The script-wide action remains beside the total.

Bulk actions use fixed widths and the same foreground as the category labels. A plus marks Select all and a minus marks Clear all. The script action aligns with the right edge of the category actions. Category sections use transparent surfaces with padding and space between rows. Active tab underlines and expanded labels share the terracotta accent, with a lighter terracotta for dark surfaces. Both bulk actions use coloured text and outlines, with a tint on hover. The Practice button uses a filled play triangle. The Settings tab contains the kana font picker and a saved kana reference option, off by default. The reference groups selected kana by script and category, with all groups collapsed initially. The drill mixes selected kana from both scripts, and the Practice button shows the combined total. Script tabs switch which selection is being edited.

The logo is a home button that returns to setup and keeps the current selections. The header stays visible during practice at phone widths.

Settings uses a sliders icon matching the script badges. The Kana font and Kana reference controls have separate headings and short descriptions.

The selection screen separates the combined practice session from the active script. The session summary lists the contributing scripts and sits beside the primary action, stacking above it on phones. A separate script-labelled count scopes the global bulk control. Section headings lead compact disclosure lists, with bold terracotta counts for rows containing selections and muted counts for empty rows.

The reading input has a 2px focus outline with a 1px offset and a 12px gap to Check.

Selected kana rows and word tiles use a terracotta tint and border in both themes. The reading card header shows Back with a left arrow and the total number of cards in the session deck. Back returns to the setup tab the learner started from with their selections intact.

The Hiragana setup offers an optional Time Trial for the fixed 46-card Basic Hiragana deck. The round shuffles the deck, advances on every answer and returns missed cards to the end of the queue. Every card must be answered correctly to finish. Progress shows cards solved out of the deck total. The timed round skips the reading reference and answer reveal, and Settings lets learners hide the live clock. The recap displays elapsed time, the local personal best, first-try accuracy and recovered cards, with a replay button for the same deck.

Regular reading practice uses a faint terracotta glow behind the prompt and a checkmark beside the confirmed reading. The checkmark animates briefly when motion is allowed. The next prompt appears immediately.

Regular practice has a combo meter above the kana. Each first-try correct answer fills the meter toward 60 and a miss or answer reveal resets it. The counter keeps counting after the meter fills. Milestones at 5, 10, 20, 30, 40, 50 and 60 show a text cue and a brief particle burst in the meter and larger sparks in side lanes beside the kana. The fill stays still until 10 and becomes thicker, brighter and faster at each 10-point tier through 60. Pointed sparkles and diamonds launch just outside the prompt text. Each milestone adds more and larger sparkles. At 30 they arrive in two gold and terracotta waves, and at 50 they gain a third wave and a glow. The latest milestone stays visible until the combo resets. Reduced motion keeps the text cue and skips the bursts and movement.

Settings offers optional combo chimes, off by default. The browser generates short rising tones at regular-practice milestones. Higher milestones use fuller chimes. Sound does not delay the next prompt or affect reduced-motion preferences.

The Pronunciation setting is off by default. When enabled, a correct answer reads the displayed kana or word with an available Japanese speech-synthesis voice. Hibi prefers a local voice and indicates when a Japanese voice is unavailable. Practice advances immediately, and a new reading replaces any speech still playing.

The Basic Kana audio build can embed a generated clip set in the standalone HTML and reuse the same sound for the corresponding Hiragana and Katakana characters. The existing Pronunciation setting controls playback. Other prompts retain browser pronunciation when a Japanese voice is available. The build labels embedded clips as AI-generated. Generation and listening review of the production clips are pending API access.

## Learning preview · exploratory

The separate learning preview adds Quick Recall under the existing session controls. This material-first placement shares Classic’s selected kana and vocabulary, so learners can choose timing without rebuilding a deck. A future mode-first entry suits returning learners who know they want a hands-free round or a challenge. If both entry points prove useful, route them to the same configuration. Defer a Home/Learn/Practise/Progress navigation until each destination has a distinct job.

Quick Recall presents the same prompt and reading in both variants. Hands-free automatically advances after the answer hold and reports exposure only. Interactive waits for a self-rating or skip and offers a round of missed items. Both allow early reveal and replay. Timed stages can pause, and an untimed setting gives manual control over reveal. The preview has 3/5/10/15-second recall choices, adjustable reveal time for hands-free, and finite rounds of 10, 20 or the full selection. Validate adaptive word timings and continuous mode after testing the basic interaction. Existing optional pronunciation can play on reveal. The existing word data lacks verified meanings, so the preview shows readings only.

The Progress tab keeps the existing row picker in practice setup. Progress contains a targeted review shortcut, an inspectable kana chart and example recent practice. The chart has independent script and category filters, and each tile opens an example history beneath its row. Text labels distinguish familiarity states in both themes. The review button opens Classic with six example review kana, leaves normal practice selections intact and returns to Progress on Back. This preview uses the existing endless Classic loop for the targeted deck. A finite recap for this flow remains exploratory.

The preview shares the existing logo, palette, fonts and drill. Sample familiarity is fixed illustrative data. Quick Recall’s results live for the open page. The Progress chart and recent practice show example data. Its saved preferences and Time Trial records have a separate namespace from the working version. Public integration, a real proficiency model and verified audio are pending.

The English meanings prototype shows a short English gloss below each vocabulary item in the picker. Classic feedback shows the gloss on a correct answer or reveal, and Quick Recall shows it at reveal. The Japanese prompt remains the focus of the reading task.

## Kanji Phase 1 preview

Kanji uses the existing picker and stacked practice card patterns, themes and font preferences. The character detail gives preferred readings and two related words. Three short recognition exercises use explicit choices. Word reading gives a meaning cue and word meaning gives the reading to distinguish senses. The Kanji landing page features a tinted Learning path card marked Coming soon, followed by six visible collection rows. Frequency, School grades, Themes and Custom selection open dedicated collection views. JLPT and Components are marked Coming later. Selections are shared across collections during the visit. Custom selection retains the grouping control. Practice returns to its originating collection.

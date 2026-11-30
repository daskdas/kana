# Kanji Phase 1 architecture

The aligned home, Material, Progress and Settings screens in `index.html` are the baseline. The existing Kanji tab opens a dedicated picker and detail view. `kanji.js` owns the Kanji session, delegates common navigation to the existing shell, and uses the existing font, theme, stacked card styles and optional milestone chimes. All Kanji state is session-local. Kana selections, scoring, preferences and practice handlers retain their existing code paths.

The generated catalogue and human-edited starter source are separate from practice logic. The classic script data file works when opened directly from disk and on a static host. Future guided and spaced review flows can share the catalogue and a persistent item-by-skill event log. See [DATA.md](DATA.md).

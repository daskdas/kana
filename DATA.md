# Kanji data

Phase 1 uses the existing Hibi UI and an independently curated beginner selection. The published files load locally without a backend, build step or runtime network requests for Kanji material.

| File | Role |
| --- | --- |
| `data/kanji-starter.txt` | Editorial selection. Each theme heading precedes rows with a character, preferred English meanings, on and kun readings, and example words with Japanese readings and short English glosses. |
| `data/kanji-sources.json` | Source revision, exact release assets and SHA-256 pins. |
| `data/kanji-starter.js` | Generated catalogue. One record per Unicode code point and one word record per spelling and reading. Collections are views of the same character records. |
| `tools/build-kanji.py` | Standard-library Python exporter. It validates archive hashes, emits a restricted field set and joins applicable JMdict senses. |

The starter covers 100 distinct characters and 200 distinct word cards. Word and character readings shown in the lesson are curated. A JMdict match adds dictionary IDs and alternatives when the common-word snapshot contains a suitable entry. Some editorial examples are inflected forms or everyday phrases outside the common headword subset. They keep their Hibi spelling-and-reading IDs and have no JMdict link.

Grade, primary stroke count, classical radical number and frequency come from KANJIDIC2. Frequency reflects a newspaper survey. The JLPT organisers do not publish a modern character list. Modern labels stay unavailable until Hibi documents and reviews its estimation method. Historical JLPT levels are excluded. [KANJIDIC2 field descriptions](https://ftp.edrdg.org/pub/Nihongo/kanjidic2_ov.html) · [JLPT FAQ](https://www.jlpt.jp/e/faq/index.html)

## Update procedure

1. Review EDRDG inputs monthly and before publishing. EDRDG requires a regular update procedure, with monthly updates as its example for web dictionary services. Check whether the newest mirrored export tracks the upstream dictionaries. Prefer a verified upstream snapshot if the mirror falls behind. Record the review date and responsible maintainer.
2. Confirm the publisher's licence, field exceptions, source date and schema before changing the pins. Download the two assets from the pinned release, verify SHA-256 against the publisher's digest when published, and update the manifest. Keep archive files outside the public directory.
3. Run `python3 tools/build-kanji.py /path/to/kanjidic2-en.json.tgz /path/to/jmdict-eng-common.json.tgz` using the downloaded archives. Review affected grade, frequency, readings, senses, missing links and item counts. Review the export against the field allowlist in THIRD_PARTY_NOTICES.md.
4. Open `index.html`. Verify selections persist across collections during the visit and complete all three exercises. Test Kana entry points, mobile width and both themes. Publish the catalogue, manifest and notices together, keeping the previous version recoverable.
5. For future persisted progress, keep catalogue revisions separate from exercise IDs. Store evidence by item and skill, and review migrations for changed spellings, meanings and readings. Recognition choices, delayed recall, latency and handwriting should remain distinguishable.

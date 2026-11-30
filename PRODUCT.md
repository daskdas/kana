# Hibi product

Hibi is an independent Japanese learning platform. It brings focused practice, structured learning and long-term review into one accessible experience. The web prototype starts with reading hiragana and katakana.

## Principles

- Keep core learning free. Donations and optional supporter memberships may help cover hosting, infrastructure and development. They remain future options.
- Prioritise learning and retention. Evaluate whether learners recall material over time and can apply it with less help. Treat engagement metrics as context for those outcomes.
- Encourage regular practice with positive feedback and optional, non-punitive rewards. Learners can return after a break and continue at their own pace.
- Give learners control over what they practise, how they practise and when they stop.
- Design and test for desktop and mobile web. Keep learning logic, versioned learning data and progress portable to a dedicated mobile app.
- Use independently developed functionality and original or appropriately licensed resources.

## Scope

The current product scope is learner-selected kana reading practice with immediate rōmaji feedback. Kana expansion, structured vocabulary and kanji learning, durable review and portable progress are possible next steps. See [ROADMAP.md](ROADMAP.md) for current implementation and future work.

RealKana, WaniKani, Duolingo and Anki are functional or conceptual references. Hibi may learn from their interaction patterns, learning methods, navigation, spaced repetition and gamification. Build Hibi's implementation and visual identity independently. Obtain permission before reusing proprietary code, distinctive branding, educational material, mnemonics, illustrations or recordings. Apply the same rule to references from Japanese art and games such as Ōkami. Develop original artwork or verify a licence before reuse.

## Resource policy

Prefer resources that permit commercial and non-commercial use. MIT, Apache 2.0, SIL Open Font License, CC0, CC BY and CC BY-SA are candidates. Check each resource's exact version, scope and conditions, including share-alike where applicable. Flag non-commercial restrictions, missing or unclear licences and incompatible terms before integration. Public availability and shared Anki decks do not establish permission.

Keep educational datasets separable from application code where practical. Maintain the [resource register](THIRD_PARTY_NOTICES.md) and original licence texts in [licenses/](licenses/README.md). A future public Sources & Licences page should credit resources actually used and provide the required notices.

## Learning over time

Hibi should help people acquire Japanese, keep it usable during breaks, and apply it in increasingly meaningful reading. The starting problem is familiar: kana learned earlier in the year can fade when it goes unused. Hibi should welcome beginners, active learners and returning learners with practice they can start immediately.

- **Learn** new material with guidance.
- **Remember** it through retrieval across sessions.
- **Apply** it in words, phrases and eventually passages.
- **Enjoy** practice at your own pace, with optional challenge and feedback.

Accuracy is whether an answer is correct. Fluency is how readily the learner can recall or recognise it, measured with the task and input method in view. Retention requires evidence after a delay. Use these separately, and treat repeat answers in the same session as reinforcement. A return after a break is an opportunity for a short check-in.

Research informing proposals: [Karpicke and Roediger on foreign-language vocabulary retrieval](https://pubmed.ncbi.nlm.nih.gov/18276894/), [Dunlosky et al. on retrieval, spacing and interleaving](https://pubmed.ncbi.nlm.nih.gov/26173288/), [Brunmair and Richter on when interleaving helps discrimination](https://pubmed.ncbi.nlm.nih.gov/31556629/), and [Butler et al. on corrective feedback](https://learninglab.psych.purdue.edu/downloads/2007/2007_Butler_Karpicke_Roediger_JEPA.pdf). Keep immediate answer feedback in Classic as a usability choice. Try contrasting visually similar kana in targeted sets and evaluate immediate accuracy and delayed recall separately. For reading automaticity, compare performance on comparable reading tasks over time and use progressively meaningful material. A countdown is a presentation aid. Typed response time includes motor and device effects.

Core learning stays free, local-first and usable without registration. Optional future sync and backups can add convenience. Respect opt-outs for motion, audio and challenge mechanics. Keep review recommendations short and skippable and use a welcoming refresh session after a break. Evaluate whether users recall and apply Japanese after a gap, rather than rewarding screen time or uninterrupted attendance.

[Cepeda et al.’s spacing study](https://pubmed.ncbi.nlm.nih.gov/19076480/) found that useful gaps vary with the target retention interval. It informs testing review schedules rather than prescribing Hibi’s intervals. [LaBerge and Samuels’ reading theory](https://doi.org/10.1016/0010-0285%2874%2990015-2) distinguishes accuracy from automaticity. [Pigada and Schmitt’s exploratory case study](https://nflrc.hawaii.edu/rfl/item/114) looked at vocabulary knowledge gained through reading in a second language. For Hibi, test whether kana recognition transfers to new words and short passages and whether learners understand what they read.

## Kanji

Kanji begins with independent practice using a curated starter pack. A future optional guided path will use the same catalogue and build from characters to everyday vocabulary. Free access to core learning and independent practice remains a product principle.

# CLIENT_REVISION.md

## Status and authority

This document records the latest client-requested revisions for **Peta Petualangan Membaca** based on the WhatsApp feedback and two visual reference screenshots supplied by the project owner on 8 December 2026.

Treat this document as the latest client change request. Keep the original learning objectives, four learning stations, target audience, CIRC model, and Mindful-Meaningful-Joyful approach from `CLAUDE.md` unless this document explicitly changes a presentation or implementation detail. If an old instruction conflicts with this document, follow this document for the changed area while preserving the original educational requirements.

Do not treat the screenshots as exact UI templates or as approved learning content. They are visual references only. The map screenshot demonstrates the desired richness, illustrated environment, and sense of an adventure journey. The second screenshot demonstrates the desired presence of a dedicated information/help/profile-like page and a more designed interface. The actual map, labels, illustrations, and learning content must match this project's four stations and approved material.

## 1. Client feedback translated into requirements

### CR-01: Replace or redesign the adventure map

**Client intent:** The existing adventure map may be replaced. The client is open to a different map design, provided it has a similar illustrated, colorful, storybook feel to the supplied reference. The reference image is not an exact content template; some objects and labels in it do not match the learning material.

**Implementation requirements:**
- Do not copy the reference map literally.
- Create an original, coherent illustrated world that feels rich, warm, playful, and child-friendly.
- The map must clearly contain and connect the four actual learning stations: (1) Gerbang Huruf & Bunyi, (2) Hutan Suku Kata, (3) Kampung Cerita, and (4) Puncak Tantangan & Refleksi.
- Ensure all location labels, signs, icons, and decorative details are relevant to the actual station content. Do not include unrelated objects or incorrect learning labels just because they appear in the reference image.
- Avoid a flat, plain, empty, or generic background. Use layered landscape elements such as paths, trees, hills, buildings, water, flowers, clouds, and small storybook details, while keeping clickable locations easy to identify.
- Preserve legible navigation and sufficient contrast. Decorative illustration must not obscure controls or text.
- If the project already has a map, inspect it first and improve or replace it rather than creating a second competing map.

### CR-02: Add a dedicated profile / information page

**Client intent:** The client wants a page resembling the second supplied reference, described as a profile/information page. The reference visibly shows a designed page titled "Petunjuk & Informasi" with a friendly mascot/illustration, navigation tabs or categories, and an information panel.

**Implementation requirements:**
- Add a dedicated, discoverable `Petunjuk & Informasi` page or screen.
- Include clear usage instructions for students, how the group works together, how to navigate the map, how to play audio, and how to answer activities.
- Include a configurable profile/about section for the material owner or creator if the existing project context supports it. Do not invent the person's biography, credentials, school, contact details, or photo.
- Use editable configuration/content fields for profile name, role, short description, and optional avatar. Show placeholders when these details have not been provided.
- Use the second screenshot as a layout/style reference only, not as a source of text to copy.
- Make the page accessible from the main map and provide a clear way back.

**Ambiguity handling:** The client phrased this as wanting a "profil" and supplied a screenshot titled "Petunjuk & Informasi". Implement the combined information/help page with a clearly separated optional profile/about section. Do not invent a full social profile or student account page.

### CR-03: Replace the background music with children's music

**Implementation requirements:**
- Replace any current generic/adult-sounding background track with a child-appropriate Indonesian children's song or instrumental arrangement suitable for a primary-school learning activity.
- Use only audio supplied by the client, properly licensed audio, public-domain audio, or original audio created specifically for this project. Do not download or embed copyrighted commercial songs without permission.
- Keep background music low in the mix and do not let it compete with narration, letter pronunciation, quiz feedback, or instructions.
- Provide a visible music on/off control and remember the user's preference during the current session.
- Pause or duck background music while important spoken instructions, story narration, or quiz feedback plays.
- If no approved music file exists yet, implement the audio slot and a clearly documented placeholder; do not silently keep the old music.

### CR-04: Website name and URL should be configurable for the client's identity

**Client intent:** The client wants the website link/name to match their own name, but has not supplied the exact final name, slug, or domain in the feedback.

**Implementation requirements:**
- Separate the product title, owner/profile display name, and URL slug. They are different settings.
- Keep these values in one clearly documented configuration file or environment-based configuration, not hardcoded throughout components.
- Use safe placeholders such as `SITE_DISPLAY_NAME`, `OWNER_DISPLAY_NAME`, and `SITE_SLUG` until the client provides exact values.
- Do not register, purchase, deploy to, or claim ownership of a domain.
- Do not invent the client's personal name or final URL.
- Ensure changing the display name or slug later does not require rewriting every page.

### CR-05: Prepare for the client to create/manage their own account later

**Client intent:** The client says they want to make their own account later. The exact account provider and purpose are not specified.

**Implementation requirements for the current MVP:**
- Do not add fake login, hardcoded credentials, or a nonfunctional registration flow.
- Keep the current student learning flow usable without student accounts, consistent with the original one-laptop-per-group requirement.
- Keep owner identity/profile settings separate from student group session data.
- Keep branding/profile configuration modular so a future owner account or content-management feature can be added without rewriting learning stations.
- Add a clearly documented future integration point for owner authentication/account management.
- Do not connect an external auth provider or backend unless the project owner explicitly requests it and provides the required configuration.

### CR-06: Use child-like Indonesian voices for spoken content

**Client intent:** The client prefers a child/children's voice for spoken narration and instructions.

**Implementation requirements:**
- Use clear, friendly, age-appropriate Indonesian pronunciation.
- Prefer client-provided recordings or recordings created with explicit permission. Do not imitate a specific real child or use a person's voice without permission.
- Organize audio assets by purpose (opening, instructions, letters, syllables/words, stories, correct feedback, retry feedback, button interactions, closing).
- Use replaceable audio file references in content data. Do not embed audio paths all over UI components.
- If child-voice recordings are not yet supplied, implement the audio system with clearly named placeholders and document the exact recording list needed.
- Browser text-to-speech may be used only as a temporary fallback. Voice availability differs by device, so do not claim it will sound like a child on every laptop.
- Avoid overlapping narration and sound effects.

### CR-07: Fix slide/screen 2 celebration wording and language consistency

**Client intent:** The "Yeay kalian hebat" moment on slide/screen 2 is unclear and still sounds partly English.

**Implementation requirements:**
- Review the full screen-2/Group Setup transition and all associated visual text, narration, and sound assets.
- Use natural, simple Indonesian appropriate for Grade 2 elementary students.
- Remove unintended English phrases from visible text and spoken audio, except unavoidable product/technical names.
- Make the celebration text and voice-over say the same thing.
- Suggested copy: "Yeay, kalian hebat! Regu kalian sudah siap memulai petualangan membaca!"
- Check every other screen for similar mixed-language or unclear child-facing copy.

### CR-08: Add distinct quiz feedback sounds

**Client intent:** Correct answers should sound celebratory (for example, a cheerful "Hore!"); incorrect answers should have a distinguishable, gentle response.

**Implementation requirements:**
- Correct answer: play a short, cheerful, child-friendly success sound and show positive Indonesian feedback.
- Incorrect answer: play a soft, non-frightening sound and show an encouraging retry message, such as "Belum tepat. Yuk, coba lagi!"
- Do not shame, scold, startle, or label a child as wrong/bad.
- Keep correct and retry sounds distinct, short, and quieter than narration.
- Include mute/volume handling and prevent sound overlap.
- If the exact sound files are unavailable, provide replaceable placeholders and document them in the asset manifest.

### CR-09: Add tactile button press sound

**Client intent:** Clicking buttons should produce a soft, satisfying sound, described as a small bouncing or "mantul" effect.

**Implementation requirements:**
- Add a short, soft click/pop/bounce sound to meaningful interactive buttons.
- Do not play the sound on every decorative element, hover, or frequent keyboard event.
- Keep it subtle and non-repetitive; avoid a loud arcade/game effect.
- Respect the global sound setting. Muting sound must silence button effects too.
- Prevent sounds from stacking during rapid clicks.
- Ensure the interface remains fully usable if sound is disabled or the asset is missing.

### CR-10: Pos 4 retelling must accept spoken student answers and check relevance

**Client intent:** During Pos 4, students should retell or say something to the website. The website should understand whether the student's spoken response matches the story/learning content and provide feedback.

**This is a significant functional requirement, not merely an audio-player change.**

**Implementation requirements:**
- Provide a clear `Mulai Bercerita` / `Rekam Cerita` interaction in Pos 4.
- Request microphone permission only after an explicit student action and explain why the microphone is needed in simple Indonesian.
- Capture speech and display the recognized transcript where supported.
- Set the intended language to Indonesian (`id-ID`).
- Let the group review, edit, or retry the transcript before submitting it for evaluation.
- Evaluate the retelling against teacher-approved story facts, expected ideas, or a configurable rubric. Do not require an exact sentence or exact word order; accept reasonable paraphrases and age-appropriate wording.
- Give constructive feedback in simple Indonesian: identify an idea that was mentioned and gently suggest an important idea that may still be missing.
- Store the transcript and evaluation result in the current local group session only. Do not upload children's voice recordings or transcripts to an external service by default.
- Do not claim that keyword matching is full semantic understanding or AI comprehension.

**Technical fallback and honesty requirements:**
- Speech recognition support and voice availability vary across browsers/devices and may require an internet connection. Detect feature availability at runtime.
- If speech recognition is unavailable or permission is denied, provide a usable text-entry fallback so the learning activity can still be completed.
- For the MVP, implement a transparent local evaluation method using configurable required ideas/keywords and reasonable phrase matching, with clear limitations. Keep this evaluator behind a replaceable interface so a future approved semantic/AI evaluator can be integrated.
- Do not silently send student speech, transcripts, names, or other personal information to a third-party API.
- A genuinely flexible semantic evaluator may require an approved online service/backend, privacy review, and client consent. Document this as a future enhancement unless the project owner has already supplied an approved service and credentials.
- Never fabricate a transcript or display a successful evaluation if recognition failed.

### CR-11: Background illustrations must be rich, not plain

**Client intent:** The client does not want plain/empty backgrounds. The reference images are examples of the desired visual richness, not mandatory exact content.

**Implementation requirements:**
- Use illustrated, contextual backgrounds throughout the experience: cover, map, four stations, information page, appreciation, and reflection.
- Keep the same storybook illustration language across the entire site.
- Use location-specific details: alphabet garden/gate, leafy forest and syllable blocks, village/library/story setting, and mountain/summit.
- Use layered scenery and subtle decorative details, but preserve contrast and reading space.
- Use calm/less busy surfaces behind long reading passages, quizzes, and forms. Richness must not reduce readability.
- Do not use unrelated stock photos or random backgrounds that conflict with the content.
- If a required illustration is not available, create a clearly labeled placeholder with the correct composition and asset name rather than using an unrelated image.

## 2. Updated screen and feature checklist

1. **Cover:** original illustrated world, configurable site title, child-friendly opening voice, approved children's background music, sound control.
2. **Group Setup / Screen 2:** Indonesian-only copy and narration; clear celebratory transition; group identity and reading turns remain.
3. **Adventure Map:** redesign using an original illustrated map; all four stations correctly represented; no plain background.
4. **Petunjuk & Informasi:** dedicated help/information page with mascot/illustration and an optional editable owner profile section.
5. **Pos 1:** child-friendly Indonesian pronunciation audio; correct/retry feedback sounds; all original letter-learning requirements retained.
6. **Pos 2:** child-friendly word/syllable audio; positive and retry sounds; all original syllable-building requirements retained.
7. **Pos 3:** story narration and vocabulary audio; rich but readable illustrated reading environment; all original CIRC discussion requirements retained.
8. **Pos 4:** spoken retelling flow, transcript review, transparent relevance checking, text fallback, reflection, and encouraging feedback.
9. **Global UI:** subtle button press sounds, global audio settings, consistent Indonesian language, rich contextual backgrounds.
10. **Branding/configuration:** configurable site title, owner display name, profile details, and URL slug; no invented final domain or personal information.
11. **Session behavior:** maintain one group session per laptop as in the original scope; owner account functionality remains a future integration unless explicitly supplied.

## 3. Asset manifest additions

Add/update the asset manifest with these replaceable assets:

- `audio/music/children-background.*`
- `audio/opening/welcome.*`
- `audio/feedback/correct.*`
- `audio/feedback/retry.*`
- `audio/ui/button-pop.*`
- `audio/narration/screen-2-celebration.*`
- `audio/narration/letters/*`
- `audio/narration/syllables/*`
- `audio/narration/stories/*`
- `images/world/master-map.*`
- `images/world/alphabet-gate.*`
- `images/world/syllable-forest.*`
- `images/world/story-village.*`
- `images/world/challenge-mountain.*`
- `images/characters/mascot-*.*`
- `images/ui/information-profile.*`

Use actual extensions and filenames that match the assets supplied in the repository. Do not create broken references to files that do not exist. If a file is not supplied, mark it as a placeholder/TODO and preserve a graceful fallback.

## 4. Configuration requirements

Create one central configuration source for branding and optional profile data, for example:

```ts
export const siteConfig = {
  siteTitle: "Peta Petualangan Membaca",
  siteSlug: "peta-petualangan-membaca",
  ownerDisplayName: "[Nama pemilik belum diberikan]",
  ownerRole: "[Peran belum diberikan]",
  ownerBio: "[Deskripsi belum diberikan]",
  ownerAvatar: null,
};
```

Do not display bracketed placeholders as final public-facing profile content. Hide unavailable optional fields or label them as editable draft content in development.

## 5. Acceptance criteria for the client revisions

The revision is not complete until all applicable criteria below are satisfied:

- The main map is visibly illustrated and accurately represents the four learning stations.
- The supplied map reference is treated as inspiration, not copied as incorrect learning content.
- A dedicated Petunjuk & Informasi page exists and is reachable from the main map.
- Optional profile/owner details are configurable and no personal information is invented.
- Website title and URL slug are configurable in one place.
- The UI and child-facing narration use clear Indonesian consistently.
- Screen 2's celebration is understandable and contains no unintended English speech/text.
- Background music, narration, correct-answer sound, retry sound, and button sound are independently controllable and do not overlap improperly.
- Missing audio files do not crash the application.
- Pos 4 can accept speech where supported, displays the transcript, and provides a text fallback.
- Pos 4 evaluation checks relevant ideas using a transparent rubric and does not claim full AI understanding when only local keyword matching is used.
- Microphone permission is requested only after an explicit user action.
- Student speech/transcripts are not sent externally without approved service configuration and consent.
- Every major screen has a contextual illustrated background while reading/quiz areas remain legible.
- Existing learning objectives, CIRC collaboration, and the Mindful-Meaningful-Joyful approach remain intact.

## 6. Instructions to Claude Code

Before changing code:
1. Read `CLAUDE.md` and this entire `CLIENT_REVISION.md`.
2. Inspect the current repository, existing UI, routes, components, content, audio, and image assets.
3. Identify existing implementations that already satisfy these requests. Reuse and improve them rather than duplicating pages or services.
4. Produce a concise internal change checklist, then implement the full revision in the existing project.

During implementation:
- Treat this as a client revision of the existing application, not permission to discard working features or rebuild everything without reason.
- Preserve original educational requirements unless explicitly changed here.
- Implement all feasible requirements in the current MVP. Do not stop after analysis or a plan.
- Do not ask the user for routine approvals. Make sensible decisions and use clearly identified placeholders for missing personal details, approved music, child voice recordings, and story/rubric content.
- Do not invent the client's name, profile biography, domain, credentials, or approved media assets.
- Do not use copyrighted commercial children's songs or unapproved voice recordings.
- Do not add an external AI/API integration for children's speech without explicit approval and configuration.
- Keep speech recognition/evaluation modular and provide graceful fallbacks.
- Ensure all new visible copy is in natural Indonesian appropriate for Grade 2 students.

After implementation:
1. Run the project's available lint, type-check, tests, and production build commands.
2. Fix errors introduced by the revision.
3. Test navigation, audio controls, group session persistence, quiz feedback, and Pos 4 speech/text fallback.
4. Report what was implemented, what is still using placeholders, what assets the client must provide, and any technical limitations honestly.

## 7. Required client-supplied items still outstanding

The application should not be blocked by these missing items; use placeholders and document them:
- Exact owner/client display name.
- Desired final URL slug and domain (if already owned).
- Owner profile photo/avatar, role, and approved biography.
- Approved children's background music file or license/source.
- Approved Indonesian child-voice recordings, or permission to use a selected voice provider.
- Final story text, retelling facts/rubric, and answer keys approved by the teacher/material author.
- Any school logo or institutional identity that must appear.

Do not ask for these before implementing the rest. Finish the work with configurable placeholders and clearly list the remaining inputs in the final report.

## 8. Visual reference files

When available in the local repository, place the client's screenshots at:

- `docs/references/client-feedback.webp` — full feedback screenshot / message context.
- `docs/references/client-map-reference.png` — cropped map illustration reference, if supplied separately.
- `docs/references/client-information-page-reference.png` — cropped Petunjuk & Informasi page reference, if supplied separately.

Claude Code must inspect these local reference images before redesigning the map or information page. If only the full feedback screenshot is available, inspect it and use the embedded examples as visual guidance; do not assume the embedded learning labels or content are correct for this project. If the image files are absent from the local repository, continue using the written requirements in this document and report that the references were not available locally.

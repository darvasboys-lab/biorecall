# BioRecall V1.1 Mobile
Mobile-first biochemistry revision PWA. Original educational prompts aligned to Satyanarayana & Chakrapani, Biochemistry 4e (2013); textbook excluded. Starter bank of 64 study items across 5 populated chapters, with all 43 chapters indexed.
## Deploy
Settings → Pages → Deploy from a branch → main → / (root). Save. Open the Pages URL on iPhone Safari, then Share → Add to Home Screen. Offline caching follows a successful initial load. Personal progress stays on the device; export backups from Settings.
## Learning
Mixed revision prioritizes due then new cards; other modes allow early practice. Again: 10 minutes. Hard: one day and lower stage. Good: next stage (1,3,7,14,30,60,120 days). Easy: two stages. Wrong MCQs require Again. Three sessions are a daily target; completing a session increments the count, not a time-specific attendance record.
## Reminders
Calendar reminders are available in Settings. Web Push requires HTTPS, Home Screen installation on supported iPhones, a VAPID public key and permission. Generate keys using web-push, keep the private key and subscription JSON private, and set GitHub Actions secrets VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (your contact URI), PUSH_SUBSCRIPTION. The scheduled workflow, when present, runs at approximately 8 AM, 2 PM and 9 PM IST, with best-effort delivery. Test manually from Actions. Never commit secrets, subscription files or the original PDF.
## Content
Edit data.json with stable unique IDs; options put the correct answer first (shuffled on display). Source chapter references are printed page ranges. Educational use; not a clinically validated question bank. Review the older edition against current evidence before clinical use.

## v1.2 – Swipe learning
Tap a non-MCQ question to reveal it. After revealing, swipe left (Again: repeat at the back of the current queue, also due in 10 minutes if the session is closed) or right (Good: normal spaced review). Wrong MCQs require left/Again; choose an option before rating. Vertical scrolling remains enabled for long answers. Sessions end when all selected cards have been rated Okay; close anytime to retain recorded ratings. Personal mnemonics/notes are editable below the revealed answer, saved locally per card and included in progress backups. No notes are published to GitHub.

## v1.3 – Progress indicators
Permanent card number comes from the numeric suffix of the existing unique card ID; never reuse or renumber existing IDs. Session progress counts only cards cleared with Okay, so repeats do not inflate completion. Chapter and whole-bank bars show the share whose latest rating is Good/Easy (not a guarantee of long-term mastery); reviewed counts are separate. A later Again may reduce coverage. Progress bars are read-only, not seeking controls. Existing local notes and review history retain the same IDs and keys.

## v1.3.1
Overall progress is shown on Today, in every review session and on Progress. The denominator is the whole available card bank, irrespective of selected chapters. The numerator is cards whose latest rating is Good/Easy. The bar updates after each rating, including a later Again. It is read-only.

## v1.4 – Visual and pathway practice
431 study items, 366 MCQs (113 original SVG diagram/graph questions), and introductory questions in every indexed chapter. Pathway MCQs focus on 17 metabolic topics; this is an expanded starter bank, not comprehensive chapter or examination coverage. New items are original educational prompts with chapter-level references; graphics are schematic, not copied textbook figures. Select Diagram MCQ or Pathway MCQ under Practice. Revealed cycles/flowcharts/reactions can queue linked MCQs without duplicating session IDs. The Google link opens a query containing the question, answer, choices and explanation (plus relevant diagram/pathway text) and attempts to copy the same text. Personal notes are excluded from search and clipboard. Clipboard access depends on browser permissions; Google may truncate long search terms. Existing card IDs and local keys are unchanged. Verify educational content independently before using for clinical decisions.

## v1.4.1 – Touch-friendly feedback
Full-width adaptive rectangular MCQ choices with 70–76px minimum height, large text, wrapping, and persistent green/red glow and check/cross markers. Correct choices request a short vibration; incorrect choices request a double vibration. The web Vibration API is optional and unavailable in iOS Safari; visual feedback works independently. Flashcard rating actions request the same tactile patterns. No content or local progress changes.

## v1.5 – Revision first
All modes prioritize due reviews across chapters (old mistakes interleaved with other due cards). New learning waits behind due reviews; explicit modes can review ahead if capacity remains. Newly due cards are inserted during a session without duplicate IDs; already queued reviews remain ahead of fresh cards. A wrong MCQ or left rating is immediately saved once, even if the session is closed. The research dialog offers Google or in-app explanation, then repeats the card. After correcting a mistake, the next spaced check is due in 10 minutes; timely successes move to 1, 3, 7, 14, 30, 60, 120 days. Early correct answers do not accelerate the schedule. Historical lapse counts and the most recent wrong answer are retained locally and in progress backups. Past mistakes remain identifiable even after a correct answer. The notebook includes all chapters. New cards may wait across multiple sessions when the backlog is large.

## v1.6 – 100-card retention tests and simpler reminders
Each non-overlapping block of 100 distinct learned cards offers an optional exact-card test. Older learning order is estimated from available history; new first-learning timestamps are preserved. Deferred or unfinished tests are available on Today. First-pass results are persisted per ID; tests never add unrelated cards and mistakes feed spaced revision. Backups include test state. Empty mnemonic placeholders and diagram captions removed. Technical push setup removed from app UI. Phone notification permission and a local test do not activate scheduled background delivery; a secure sender and subscription are required. Calendar import is available for recurring alerts without keys. Existing subscriptions are retained unless disabled.

## v1.7 – Carbon dark mode
The sun/moon switch on Today and the study toolbar toggles light/carbon black. Choice is stored locally before the first paint; SVG diagrams, graphs, forms, popups and green/red feedback adapt to the theme. No learning data changes.

## v1.7.1 – Mobile theme reliability
The appearance button is independent of study modules and works before the bank loads. Touch targets have non-interactive SVG children and a Settings fallback. Versioned app/CSS URLs and a fresh service-worker update check reduce stale mobile assets. No user storage is cleared; old study progress stays on the device. Online reload is required to obtain the release.

## v1.8 – Mastery and active reconstruction
488 built-in items, including 22 interactive reconstruction cards across 11 pathways, 25 clinical/lab MCQs and 10 reasoning cards. Selected related cards share concept IDs; fresh variants of weak concepts are prioritized after all due reviews. Mastery is a stage-based heuristic with overdue penalty, not FSRS. Optional confidence before answering: guesses/uncertainty schedule checks in 10/60 minutes and do not count as newly learned; confident misses are recorded. Reconstruction checks all selected intermediates/enzymes and participates in standard revision and 100-card tests. Personal text/photo flashcards and question flags are device-local and included in export/import. Photographs are resized and limited by local storage. Question bank requires independent academic review. No automatic sync or new push backend activated.

## v1.9 – Read topic
Read topic opens an offline lesson for the current question, with 18 curated topic guides, study-bank explanations and available diagrams/pathways. Other topics use existing card explanations as starter notes, not exhaustive textbook summaries. Assisted correct answers use the 10-minute low-confidence review interval and do not count as newly learned. Recent reading is remembered locally for ten minutes. Topic assistance is unavailable in milestone tests to preserve first-pass scoring. No textbook pages reproduced.

## v1.9.1 – Motivating daily reminders
Three distinct study notifications at 08:00, 14:00 and 21:00 IST are shared by the scheduled sender, calendar reminders and immediate notification test. The Settings preview displays their text. Calendar import is required for recurring calendar alerts; replace any older imported events if the calendar does not update by UID. GitHub Actions schedules are approximate and require server-side credentials and a registered subscription for background push. No background delivery is claimed until tested.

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

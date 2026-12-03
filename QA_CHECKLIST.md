# QA checklist (manual)

Automated checks (`npm run check`) cover data integrity, treemap geometry, word timing and colour contrast. Everything below needs a person on real devices. Tick and date each item before release.

## Devices and browsers
- [ ] Chrome and Edge (desktop), Firefox, Safari (macOS)
- [ ] Safari on a recent iPhone and an iPhone SE-sized screen (320-375 px)
- [ ] Mid-range Android phone in Chrome; an older/low-end Android phone
- [ ] iPad portrait and landscape; phone landscape
- [ ] A laptop with integrated graphics; a machine with hardware acceleration disabled (the WebGL fallback message should appear)

## Core flow
- [ ] Intro plays; Enter starts sound and lifts into the story; Prologue moves to chapter 1
- [ ] Every chapter 1-15 loads; scene, title, counters and message do not overlap at 1920, 1440, 1280, 1024, 768 and 375 px
- [ ] Chart and Quiz open and close in chapters 4, 5 and 7-13; data blurs until the question is answered; score updates; Share score works or downloads a PNG
- [ ] Act title cards appear entering chapters 1, 7 and 12
- [ ] District explorer (chapter 2) and sources overlay (chapter 15) open, trap focus and close with Esc
- [ ] Data explorer (key E): all six tabs; treemap hover/click; time machine play/slider; scatter filters; migration hover; CSV and JSON downloads open correctly

## Documentary experience
- [ ] Narration plays in English with a natural voice on each browser; note which voice was chosen
- [ ] Subtitle word highlight stays in step with speech; with a recorded MP3 it stays in step with the audio
- [ ] Director's Mode runs chapters 1-15 without interaction, ends with credits, and Esc exits full screen cleanly
- [ ] Ambient sound changes by chapter, ducks under narration, mutes with the mute control, and does not clip

## Performance
- [ ] High quality holds 50+ fps on a reference desktop; Low quality holds 30+ fps on the oldest phone tested
- [ ] Auto quality picks Low on that phone; the Help > Graphics quality control overrides it
- [ ] Switching tabs pauses rendering and audio activity; returning resumes
- [ ] Visit all 15 chapters three times: memory (heap) stays flat; no console errors
- [ ] Lighthouse (desktop and mobile): record Performance, Accessibility, Best Practices, SEO

## Accessibility
- [ ] Whole experience operable with keyboard only; focus always visible; dialogs trap and restore focus
- [ ] Screen reader (VoiceOver or NVDA): chapter changes are announced with the narration text; "skip to data explorer" link works; charts have text equivalents (values are listed in the explorer)
- [ ] Reduced motion: no parallax, sweeps, bobbing or auto-play animation
- [ ] High-contrast and forced-colors modes remain legible
- [ ] 200% browser zoom and large system text do not hide controls
- [ ] Touch targets are at least 44 px on touch devices

## Content
- [ ] Every statistic has a source link; links open
- [ ] Spot-check 10 figures against the NSO national report
- [ ] Names in the credits are spelled as intended

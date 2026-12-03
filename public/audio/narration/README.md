# Recorded narration (optional)

Drop one MP3 per chapter in this folder, then add its chapter number to `RECORDED` in `src/animations/Narration.ts`. The app will play it instead of the browser's synthetic voice:

`ch00.mp3` (prologue) … `ch15.mp3`

- The subtitles follow the recording word by word (timing is proportional to the clip length).
- Keep each clip close to the length of its script in `NARRATION_SCRIPT.md` (about 12–20 seconds).
- Director's Mode moves to the next chapter when the clip ends.
- If a file is missing, that chapter falls back to speech synthesis, then to a timed read-through.

# Module 1: Spot the Opportunity · prototype

## How to open it
Double-click `index.html`. It opens in Chrome or Edge and works offline. Click **Begin** with your sound on.

- The menu button at the bottom left (three lines) lets you jump to any screen during a demo.
- **CC** turns the captions on and off.
- The stage scales to fit any window; full screen (F11) looks best.

## Files you can drop in later
The prototype picks these up automatically when you add them with exactly these names:

| Add this file | To this folder | What changes |
|---|---|---|
| `logo_pfizer.png` (official logo, transparent background) | `media/img` | Replaces the "Pfizer AI Academy" text on the title screen and top bar |
| `M1_04_MAYA_10.mp3`, `M1_04_MAYA_11.mp3`, `M1_04_MAYA_12.mp3` | `media/voice` | Maya's last three briefing lines get audio (until then, captions play on a timer) |
| `M1_12_MAYA_CONF_2.mp3` | `media/voice` | Maya's "trust the checklist" line gets audio |

Lines that only play when the learner changes the sample answers (for example `M1_12_MAYA_SAM`, `M1_12_MAYA_ALL` and `M1_12_MAYA_NINA_CLOSE`) also fall back to timed captions until recorded.

## What is real and what is sample data
- Dana's call is fully playable. The other four calls tick off in the time-lapse, and their answers on the review screen are sample answers (the learner can still change them; Maya's feedback follows the real answer key).
- Sample answers: Sam (No AI needed), Nina (AI-content generation), Ravi (AI-automation: deliberately wrong, so Maya's feedback has something to react to) and Grace (AI-automation).

## Folder contents
- `index.html`, `styles.css`, `app.js`: the prototype
- `media/video`: loops and scenes (sound removed, loops cross-faded so they repeat without a jump)
- `media/voice`: TTS lines, trimmed and leveled to −16 LUFS
- `media/sfx`, `media/music`: sound effects and the music bed, leveled under the voices
- `media/img`: webcam frames, scenes and the round avatars
- `media/fonts`: Noto Sans (SIL Open Font License)
- `tests/e2e.py`: the end-to-end test (Playwright); run it against a local server with `python3 -m http.server 8765` from this folder


## Update, 1 Dec 2026
- Quick recall removed; the first stage is now "Briefing".
- M1.03: Maya's scheduled meeting (notification with Join) replaces the incoming call.
- M1.04b: the four-question decision chart, built step by step; M1.04c: the three answers (AI automation, AI augmentation, Not a candidate).
- Decision, review and feedback use the three answers; Maya adds one extra line for the most likely wrong choice.
- New or changed lines without a recording show timed captions until the audio is added to media/voice (file names as in the storyboard). Outdated recordings were moved to media/voice/_old_30Nov.

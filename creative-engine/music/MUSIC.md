# Music Engine

Goal: Understand the song before animation starts.
No manual guessing. Engine detects beat, mood and hitter lines.

## Input
- Song audio file uploaded from phone
- Or trending audio clip selected by owner
- Song length can be full song, engine finds best part

## Output
- BPM (tempo)
- Beat timestamps (every beat time in seconds)
- Drop / chorus start time
- Mood: Fun Party, Sad, Romantic, Attitude
- Energy level: low, medium, high
- Hitter lines with timestamps
- Suggested reel cut: start time and end time, 45-60 seconds

## Reel Cut Rule
- Hitter lines only, not full song
- 0-3 sec hook
- Build-up verse
- Hitter chorus
- Loop ending, same pose as start
- Total 45-60 seconds

## Tools (Zero Cost)
- Python / FastAPI: engine backend
- librosa: beat, tempo, onset detection
- 【entity-Whisper¦canonical_name=Whisper】 / WhisperX: lyric transcription with word timestamps
- Essentia or open-source emotion model: mood and danceability
- FFmpeg: audio cut and final video render

## Mood To Animation Mapping
- Fun Party: fast dance, jump, confetti, bright lights
- Sad: slow sway, rain, hug, muted colors
- Romantic: slow dance, blush, sunset, soft light
- Attitude: slow walk, sunglasses, serious face, dark background

## Beat Sync Rule
Character movement must hit the beat.
- Jump / head nod on strong beat
- Expression change on lyric line change
- Background light pulse on bass beat
- Camera zoom on drop

Off-beat animation looks cheap. Beat sync is our quality mark.

## Private Rule
- Songs uploaded are private, not shared publicly
- No public deployment of music engine
- API keys in environment variables only
- Free-first tools only, no paid music API without owner approval

## Build Order
1. Upload song and play in app
2. Detect BPM and beat timestamps
3. Detect mood and energy
4. Transcribe lyrics with timestamps
5. Find hitter chorus section
6. Send beat + mood + lyrics to storytelling engine

# Video Engine

Goal: Render final vertical reel from story, characters and music.
Clean export, ready to post, no manual editing needed.

## Input
- Story scene list from storytelling engine
- Character combo and attire
- Song audio cut, hitter section 45-60 seconds
- Beat timestamps and lyric timestamps
- Background and lighting per scene

## Output
- Vertical video 1080 x 1920, 9:16
- 30 fps minimum, 60 fps if possible
- MP4 format, H.264
- Audio synced with animation and lyrics
- Loop ending, last frame matches first frame pose
- File saved in private storage

## Tools (Zero Cost)
- FFmpeg: render, cut, merge audio and video, burn lyrics
- Python / FastAPI: render job control
- Expo app: preview before final render

## Preview Rule
Owner sees preview in app before export.
Preview shows:
- Character animation on beat
- Lyric text pop
- Background and mood effect
- Play and pause with song

No export without owner approval in app.

## Render Steps
1. Cut song to hitter section
2. Generate scene frames in order
3. Sync movement to beat timestamps
4. Add lyric text word-by-word
5. Add background effects: rain, confetti, sunset, neon
6. Add watermark if enabled
7. Export MP4 and save private

## Quality Rules
- Face must stay same in every frame
- No name text for any character
- Lyric text readable on phone, large and bold
- No black bars, full 9:16 frame
- Audio not clipped, volume balanced
- Loop smooth, no sudden jump at end

## Performance Rule
- Preview: fast, low quality, on phone
- Final render: high quality, backend worker
- Free-first: no paid render service without owner approval

## Private Rule
- Rendered videos are private until owner posts them
- No public link to render files
- Private storage bucket only
- Delete temporary frames after render

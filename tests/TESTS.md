# Tests Plan

Goal: Check every small piece before moving to next piece.
Small coding piece, test, commit. Less mistakes, less rework.

## Rule
- No big build in one go
- One feature, one test, one commit
- If test fails, fix that piece only, do not change other files
- Private test songs and videos only, never public upload for testing

## Character Tests
- Guy face stays same in wedding, college, party, sad attire
- Girl sharper model face stays same in every attire
- Bruno Golden, Zara Husky, Luna, Shadow fur and eyes stay same
- No character name appears in reel preview, caption, or watermark
- Removed characters Coco and Rocky do not appear

## Music Engine Tests
- Upload song, BPM detected correctly
- Beat timestamps match song beat
- Mood detection: Fun, Sad, Romantic, Attitude
- Lyric transcription with timestamps
- Hitter section selected between 45-60 seconds
- Wrong file type gives clear error, app does not crash

## Storytelling Tests
- Fun template: dance on beat drop
- Sad template: rain, slow emotion, hug ending
- Romantic template: blush, slow dance, sunset
- Attitude template: sunglasses, slow walk, smirk
- One hero combo per reel, full family only in special
- Lyric text max 2 lines on screen

## Video Engine Tests
- Export size 1080 x 1920, vertical 9:16
- Audio and animation sync on beat
- Lyric word pop on correct time
- Loop ending matches start pose
- No black bars, no clipped audio
- Watermark OFF shows no mark, ON shows small corner mark

## Android App Tests
- Login works only for authorised owner
- No public signup button visible
- Combo, mood, attire picker selection saves correctly
- Song upload and preview play / pause works
- Saved idea loads back correctly
- Delete idea and delete render works
- Logout blocks all private screens

## Backend and Security Tests
- No login token, API access blocked
- Service role key not present in Android app code
- API keys not present in GitHub code, only environment variables
- Supabase Row Level Security ON, other user cannot see owner rows
- Storage buckets private, file link does not open without login
- Repo visibility is private

## Before Public Posting Checklist
- Owner approves final reel preview
- No character names in video or caption
- Watermark decision taken by owner
- Page name decision taken by owner
- Song use is trending audio or owner approved
- Export file downloaded to phone gallery

## Test Order
1. Character lock test
2. Music BPM test
3. Mood and lyric test
4. Story template test
5. Preview test in app
6. Export test
7. Security test
8. Full reel test, start to finish

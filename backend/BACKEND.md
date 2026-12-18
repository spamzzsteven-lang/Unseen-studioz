# Backend Plan

Goal: Private engine behind the Android app.
App only shows screens. Backend does song analysis, story building and video render.

## Stack (Zero Cost)
- Python / FastAPI: open-source backend
- Supabase free tier: database, login, private storage
- FFmpeg: audio cut and video render
- librosa: BPM, beat, energy detection
- 【entity-Whisper¦canonical_name=Whisper】 / WhisperX: lyric transcription with timestamps

No paid service without owner approval.

## Private Rules
- No public deployment
- No public signup, only authorised owner login
- Private Supabase storage buckets only
- Service role key backend only, never in Android app
- All API keys in environment variables, never in code
- Repo stays private

## Main Jobs

### 1. Auth Check
- Every request checks Supabase login token
- No token, no access
- Only owner account allowed

### 2. Song Analysis
- Receive uploaded song from app
- Detect BPM, beat timestamps, energy, mood
- Transcribe lyrics with timestamps
- Find hitter section, 45-60 seconds
- Return result to app preview

### 3. Story Builder
- Receive combo, mood, attire, lyric lines
- Select story template: Fun, Sad, Romantic, Attitude
- Build scene list with timing, expression, background, camera move
- Return scene list to app preview

### 4. Video Render
- Receive approved preview from owner
- Cut song to hitter section
- Render vertical 1080 x 1920 MP4 with FFmpeg
- Burn lyric text word-by-word on beat
- Add watermark only if enabled
- Save final MP4 in private storage
- Delete temporary frames after render

### 5. Saved Ideas
- Save combo, mood, attire, BPM, lyrics
- Load saved idea back into app
- Delete saved idea
- Owner data only, row level security on

## API Endpoints (Plan)
- POST /auth/check
- POST /song/analyze
- POST /story/build
- POST /video/render
- GET /ideas
- POST /ideas
- DELETE /ideas/{id}
- GET /renders
- DELETE /renders/{id}

## Database Tables (Supabase)
- profiles: owner login profile
- reel_ideas: combo, mood, attire, lyrics, bpm, song info
- renders: video file path, duration, created date
- songs: uploaded song path, bpm, mood, hitter start, hitter end

Row Level Security ON for every table.
User can see only own rows.

## Storage Buckets (Private)
- songs-private
- renders-private
- characters-private

No public bucket. No public file link.

## Build Order
1. FastAPI health check endpoint
2. Auth check with Supabase token
3. Song upload and BPM detection
4. Mood and lyric detection
5. Story builder
6. Video preview data
7. Final FFmpeg render
8. Saved ideas and renders list

Small piece, test, commit. One step at a time.

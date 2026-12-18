# Build Roadmap

Goal: Private, zero-cost Android studio for animated song reels.
Small piece, test, commit. One step at a time.

## Locked Decisions
- English only in app and code comments
- Private by default, nothing public without owner approval
- Zero cost first, free tools before paid services
- No character names in reels, captions, overlay, or watermark
- Same faces for recognition, variety through attire, mood, background, combo
- Reel length 45-60 seconds, hitter lines only
- Watermark OFF and no page name until owner decides

## Characters Locked
- Guy: photorealistic, messy black wavy hair, sharp jaw, light stubble
- Girl: photorealistic, sharper model look, long dark wavy hair
- Bruno: male Golden Retriever
- Zara: female Siberian Husky, blue eyes
- Luna: grey-white cat, green eyes
- Shadow: black cat, green eyes
- Removed: Coco, Rocky. Do not use.

## Stack Locked
- 【entity-GitHub¦canonical_name=GitHub】 private repo: code storage
- Expo free tier: Android app
- Supabase free tier: login, database, private storage
- Python / FastAPI: backend engine
- FFmpeg: video render
- librosa: BPM and beat detection
- 【entity-Whisper¦canonical_name=Whisper】 / WhisperX: lyric timestamps

## Planning Done
- README.md
- SECURITY.md
- documentation/PLAN.md
- creative-engine/character/CHARACTERS.md
- creative-engine/music/MUSIC.md
- creative-engine/storytelling/STORYTELLING.md
- creative-engine/video/VIDEO.md
- creative-engine/watermark/WATERMARK.md
- android-app/screens/SCREENS.md
- android-app/components/COMPONENTS.md
- backend/BACKEND.md
- tests/TESTS.md
- documentation/ROADMAP.md

## Real Code Build Order

### Phase 1: App Shell
1. Expo app setup, dark premium theme
2. Login screen UI only
3. Home screen UI only
4. Create Reel screen UI only
5. Preview screen UI only

### Phase 2: Character and Picker Logic
6. Character data file, internal names only
7. Combo picker logic
8. Mood picker logic
9. Attire picker logic
10. Saved idea local save and load

### Phase 3: Music Engine
11. Song upload in app
12. Backend health check
13. BPM and beat detection
14. Mood and energy detection
15. Lyric transcription and hitter section

### Phase 4: Story and Preview
16. Story template selector
17. Scene list builder
18. Reel preview with beat pulse and lyric pop
19. Change combo / mood / attire in preview

### Phase 5: Video Export
20. FFmpeg render test, 9:16 MP4
21. Audio cut to hitter section
22. Lyric burn on beat
23. Watermark toggle
24. Download render to phone

### Phase 6: Private Cloud
25. Supabase login real connection
26. Private storage for songs and renders
27. Saved ideas in database with Row Level Security
28. Security test, repo private, keys in environment only

### Phase 7: First Reel Test
29. One full reel, start to finish, private only
30. Owner review and fix list
31. Page name and watermark decision, only with owner approval
32. First public post, only with owner approval

## Rules For Every Phase
- One small piece at a time
- Test on phone after every piece
- Commit after every working piece
- No paid service without owner approval
- No public deployment without owner approval
- No character name reveal without owner approval

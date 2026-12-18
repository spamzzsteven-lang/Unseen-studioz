# Android App Screens

Goal: Private studio app on phone.
Only owner login. No public signup. No public deployment.

## Screen 1: Login
- Email and password login via Supabase
- No public signup button
- Only authorised users can enter
- Session stays logged in on owner phone

## Screen 2: Home
- Create New Reel button
- Saved Reel Ideas list
- Recent Renders list
- Character roster preview: couple, Bruno, Zara, Luna, Shadow
- No character names shown in public reel preview

## Screen 3: Create Reel
Step by step, one choice at a time:
1. Select combo: couple, two dogs, two cats, mix-match, full family
2. Select mood: Fun Party, Sad, Romantic, Attitude
3. Select attire: Wedding, College, Party, Sad Rainy
4. Upload song or select trending audio clip
5. Engine shows BPM, mood detected, hitter section
6. Type or edit hitter lyric lines
7. Preview animation with beat sync

## Screen 4: Preview
- Vertical 9:16 reel preview
- Play and pause with song
- Lyric text pop on beat
- Change mood, attire, combo without restarting
- Save Idea button
- Export Reel button

## Screen 5: Saved Ideas
- List of saved combos, mood, attire, lyrics, BPM
- Tap idea to load in Create Reel
- Delete idea
- Private storage only

## Screen 6: Renders
- List of exported MP4 reels
- Download to phone gallery
- Share to Instagram / Facebook by owner manually
- Delete render

## Screen 7: Settings
- Watermark on / off
- Video quality: preview / final
- Logout
- App version

## Design Rule
- Dark premium studio look
- Large tap buttons, easy on phone
- Beautiful polished design, not simple demo look
- Same character faces in preview thumbnails

## Private Rule
- Login required for every screen except Login
- No secret keys inside app code
- Supabase keys via environment config, anon key only in app
- Service role key never in app, backend onlys

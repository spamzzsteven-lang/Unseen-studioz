# Android App Components

Goal: Reusable UI pieces for the private studio app.
Build once, use in every screen. No copy-paste design.

## Core Components

### 1. CharacterCard
- Shows one character face: guy, girl, Bruno, 【entity-Zara¦canonical_name=Zara】, Luna, Shadow
- Selected state: border glow
- No public name in reel preview, internal label only in studio
- Tap to select or deselect

### 2. ComboPicker
- Options: Couple, Two Dogs, Two Cats, Dog + Cat, Full Family
- Shows small face thumbnails for each combo
- One hero combo selected at a time

### 3. MoodPicker
- Options: Fun Party, Sad, Romantic, Attitude
- Each mood has color and icon
- Selected mood controls background and animation style

### 4. AttirePicker
- Options: Wedding, College, Party, Sad Rainy, Romantic Pastel, Attitude
- Shows attire preview thumbnail
- Same faces, only outfit changes

### 5. SongUploader
- Upload song from phone
- Shows song name, duration, play button
- Shows detected BPM, mood, energy after analysis
- Hitter section selector: start and end time slider

### 6. LyricEditor
- Type or edit hitter lyric lines
- One line per beat section
- Word-by-word pop preview
- Max 2 lines on screen rule

### 7. ReelPreview
- Vertical 9:16 frame, phone size
- Play and pause button
- Beat pulse effect on background
- Lyric text overlay, large and bold
- Loop playback

### 8. BeatIndicator
- Small dots or bars pulsing on beat
- Helps owner check sync before export
- Uses BPM and beat timestamps from music engine

### 9. SavedIdeaCard
- Shows combo, mood, attire, BPM, lyric first line
- Tap to load, long press to delete
- Private ideas only

### 10. RenderCard
- Shows exported reel thumbnail
- Download, share manually, delete buttons
- Shows file size and duration

### 11. PrimaryButton
- Large tap area, premium look
- States: normal, loading, disabled
- Used for Create, Preview, Save, Export

### 12. LoadingOverlay
- Shows during song analysis and video render
- Progress text: Analyzing beat, Finding hitter lines, Rendering
- No blank screen waiting

## Design Rules
- Dark premium studio theme
- Same colors, fonts, spacing in every component
- Large buttons, easy thumb tap on phone
- Selected state always clear
- Beautiful polished look, not simple demo

## Private Rules
- No character names in exported reel components
- No secret keys in any component
- Components only show data, backend handles private logic

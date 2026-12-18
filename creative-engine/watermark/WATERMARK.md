# Watermark Engine

Goal: Protect our reels if someone downloads and reposts.
Subtle mark, not ugly, not covering faces.

## Current Rule
- No character names in watermark
- No page name in watermark until owner decides page name
- Watermark can stay OFF in early private tests
- Turn ON only before public posting, with owner approval

## Watermark Style (Later)
- Small logo or symbol only, no long text
- Bottom corner, low opacity
- Same position in every reel for recognition
- Does not cover face, pet, or lyric text
- Light version for dark background
- Dark version for light background

## Tools (Zero Cost)
- FFmpeg: overlay watermark during final render
- PNG logo with transparent background
- Position and opacity set in config, not hard-coded

## Config Options
- watermark_enabled: true / false
- watermark_position: bottom-right / bottom-left
- watermark_opacity: 0.3 to 0.6
- watermark_size: small

## Protection Rule
Watermark is for identification, not full security.
Real protection is private source files and private repo.
Never share original character files publicly.

## Private Rule
- Logo files are private studio assets
- No public sharing of watermark source files
- Page name reveal only with owner approvala

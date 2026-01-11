# Audio Files for Desktop Portfolio

This directory should contain the following audio files for the website to have full sound functionality:

## Required Files & Their Actions

1. **click_general.mp3** (or hover.mp3) - Plays for:
   - General clicks (links, icon buttons)
   - Hovering over tool/skill boxes in Work section
2. **click_close.mp3** - Plays when a sub-window closes
3. **collapsible_open.mp3** - Plays when a sub-window opens
4. **click_sfx.mp3** - Plays when toggling sound on/off (sound icon)
5. **lightmode.mp3** - Plays when switching to light mode
6. **darkmode.mp3** - Plays when switching to dark mode
7. **froghover.mp3** - Plays when hovering over the frog character
8. **bgm.mp3** - Background music (plays when frog is clicked)

**Note**: You can use the same file for both `click_general.mp3` and `hover.mp3`, or provide separate sounds.

## Where to Get Sound Effects

### Option 1: Free Sound Effect Websites
- **Zapsplat.com** (mentioned in the original site) - https://www.zapsplat.com/
- **Freesound.org** - https://freesound.org/
- **Mixkit.co** - https://mixkit.co/free-sound-effects/
- **Pixabay** - https://pixabay.com/sound-effects/

### Option 2: Extract from Original Site
If you have access to the original website's audio files, you can download them from:
- https://sharyap.com/sounds/

### Option 3: Use Placeholder Sounds
For testing purposes, you can:
1. Create silent audio files
2. Use any short click sounds for testing
3. The website will work without sounds (it checks if files exist)

## Audio File Specifications

For best results:
- **Format**: MP3 (for broad browser compatibility)
- **Sample Rate**: 44.1kHz or 48kHz
- **Bit Rate**: 128-192 kbps is sufficient
- **Length**:
  - Click sounds: 0.1-0.5 seconds
  - Hover sounds: 0.1-0.3 seconds
  - Theme sounds: 0.3-1 second
  - Frog hover: 0.3-0.5 seconds
  - BGM: 30-120 seconds (will loop)

## Testing Without Sounds

The website will work perfectly fine without audio files. If sound files are missing:
- Sound toggle button will appear but won't play anything
- No errors will be shown to users
- All other functionality (modals, theme switching, etc.) works normally

## Note

The original website uses sound effects from Zapsplat.com as mentioned in their FAQ section. You can browse their library for similar UI sound effects.

# Desktop Portfolio Website

A desktop-themed portfolio website replica inspired by https://sharyap.com with interactive elements, sound effects, and a playful retro aesthetic.

## Features

- **Desktop Aesthetic**: Beautiful gradient background with retro desktop vibes
- **Theme Switching**: Dark/light mode toggle with persistent localStorage
- **Sound System**: Interactive sound effects for all actions (optional)
- **Modal Windows**: 6 content sections (About, Links, Work, FAQ, Contact, Downloads)
- **Froggert Character**: Animated desktop buddy that plays background music
- **Gallery Lightbox**: Click images in the Work section to view full-screen
- **Responsive Design**: Optimized for both mobile and desktop
- **Smooth Animations**: Bobbing frog, hover effects, and transitions

## File Structure

```
WebFolio/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Custom CSS with animations
├── js/
│   └── main.js            # All JavaScript functionality
├── sounds/                # Audio files (see sounds/README.md)
│   ├── click_general.mp3
│   ├── click_close.mp3
│   ├── hover.mp3
│   ├── lightmode.mp3
│   ├── darkmode.mp3
│   ├── froghover.mp3
│   └── bgm.mp3
└── static/
    └── img/               # All image assets
```

## Quick Start

### 1. Open in Browser
Simply open `index.html` in any modern web browser:
- Chrome 37+
- Firefox 98+
- Safari 15.4+
- Edge 79+

### 2. Edit with Any Text Editor
You can edit the files with:
- **VSCodium** (your preference!)
- VS Code
- Sublime Text
- Notepad++
- Any text editor

**No installation required!** The website uses CDN links for:
- Tailwind CSS
- DaisyUI
- Howler.js (sound library)
- Font Awesome (icons)

## Customization Guide

### Change Colors

Edit `index.html` at line 21 in the Tailwind config:

```javascript
colors: {
    'primary': '#FF9BCB',          // Main pink color
    'primary-light': '#FFC1E0',    // Light pink
    'primary-lighter': '#FFE5F1',  // Lightest pink
    // ... more colors
}
```

### Modify Content

All content is in `index.html`:
- **Hero section**: Lines 50-150 (title, subtitle, icon buttons)
- **About modal**: Lines 155-250
- **Links modal**: Lines 252-350
- **Work modal**: Lines 352-500
- **FAQ modal**: Lines 502-600
- **Contact modal**: Lines 602-700
- **Downloads modal**: Lines 702-800

### Change Images

Replace images in `static/img/` folder:
- Keep the same filename
- Or update the `src` attribute in `index.html`

Each icon needs two versions:
- Light mode: `icon_name.jpg`
- Dark mode: `icon_name_dark.jpg`

### Adjust Animations

Edit `css/styles.css`:
- **Froggert bobbing**: Line 34 (`@keyframes bobbing`)
- **Modal animations**: Lines 85-120
- **Hover effects**: Lines 60-80

### Disable Sounds

Sounds are optional! The site works perfectly without them:
1. Don't add audio files to `/sounds/` folder
2. Or set `soundsEnabled = false` in `js/main.js` (line 8)

## How It Works

### Theme System
- Saves preference to `localStorage`
- Adds/removes `dark` class on `<html>` element
- Tailwind CSS `dark:` prefix handles styling
- Plays sound on toggle

### Modal System
- Uses HTML5 `<dialog>` element
- Opens with `.showModal()`
- Closes on backdrop click, close button, or ESC key
- Prevents body scroll when open

### Sound System
- Powered by Howler.js library
- Mute/unmute button saves to `localStorage`
- Plays sounds on:
  - Button clicks
  - Modal open/close
  - Hover events
  - Theme switching
  - Frog interactions

### Froggert Character
- Animated with CSS (`@keyframes bobbing`)
- Click to play/stop background music
- Plays hover sound
- Has light/dark mode images

### Gallery Lightbox
- Click any image in Work section
- Full-screen overlay with caption
- Close with backdrop click or ESC key
- Smooth fade-in animation

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Dialog Element | 37+ | 98+ | 15.4+ | 79+ |
| CSS Variables | 49+ | 31+ | 9.1+ | 15+ |
| LocalStorage | 4+ | 3.5+ | 4+ | 8+ |
| Flexbox | 29+ | 28+ | 9+ | 11+ |

**Note**: For older browsers, you may need to add polyfills or use alternative modal implementations.

## Performance Tips

1. **Image Optimization**: Compress images with tools like TinyPNG
2. **Lazy Loading**: Already enabled with `loading="lazy"` attribute
3. **CDN Caching**: Tailwind/DaisyUI/Howler.js cached by browser
4. **Audio Preload**: Sound files load on demand

## Accessibility

- **Keyboard Navigation**: Tab through all interactive elements
- **Screen Readers**: Semantic HTML with proper alt text
- **Focus Indicators**: Visible focus outlines on all buttons
- **Color Contrast**: WCAG AA compliant in both themes
- **Modal Focus Trap**: Native dialog element handles focus

## Known Limitations

1. **CDN Dependency**: Requires internet for Tailwind/DaisyUI/Howler.js
   - **Solution**: Download and host locally if needed
2. **Dialog Element Support**: Not supported in very old browsers
   - **Solution**: Use a polyfill like `dialog-polyfill`
3. **Audio Files**: Need to be sourced separately
   - **Solution**: See `sounds/README.md` for options

## Troubleshooting

### Modals won't open
- Check browser console for errors
- Ensure all CDN links are loading
- Verify `data-modal` attributes match dialog IDs

### Images not loading
- Check file paths in `index.html`
- Ensure images exist in `static/img/` folder
- Check browser console for 404 errors

### Sounds not playing
- Check audio files exist in `sounds/` folder
- Ensure sound is enabled (speaker icon in top-left)
- Check browser console for audio errors
- Some browsers require user interaction before playing audio

### Theme not persisting
- Check browser allows localStorage
- Verify localStorage isn't disabled
- Check browser console for errors

### Responsive issues
- Clear browser cache
- Check viewport meta tag in `<head>`
- Test with browser DevTools responsive mode

## Credits

- **Original Design**: Sharlene Yap (https://sharyap.com)
- **Tailwind CSS**: https://tailwindcss.com
- **DaisyUI**: https://daisyui.com
- **Howler.js**: https://howlerjs.com
- **Font Awesome**: https://fontawesome.com

## License

This is a replica/template for educational purposes. Please create your own content and images when using this template for your portfolio.

## Support

For issues or questions:
1. Check this README
2. Check `sounds/README.md` for audio setup
3. Inspect browser console for errors
4. Review the code comments in `js/main.js`

## Tips for Beginners

### Editing HTML
- Look for `<!-- Comments like this -->` to find sections
- Change text between `<tags>` to update content
- Update `src=""` attributes to change images
- Modify `href=""` attributes to change links

### Editing CSS
- CSS Variables are at the top of `styles.css`
- Change colors by editing hex codes (e.g., `#FF9BCB`)
- Adjust sizes by changing `rem` or `px` values
- Test changes by refreshing browser

### Editing JavaScript
- Most settings are at the top of `main.js`
- Comment out code with `//` for single lines
- Use `/* */` for multiple lines
- Test in browser console for errors

## Next Steps

1. **Add your content**: Replace text and images with your own
2. **Get audio files**: Follow instructions in `sounds/README.md`
3. **Customize colors**: Edit the Tailwind config in `index.html`
4. **Test on mobile**: Use browser DevTools responsive mode
5. **Deploy**: Upload to GitHub Pages, Netlify, or Vercel

Enjoy your new desktop portfolio website! 🎨✨🐸

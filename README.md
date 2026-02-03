# Spotify Clone

A beautiful Spotify clone web player built with HTML, CSS, and JavaScript.

## Features

- Play/Pause functionality
- Next/Previous track navigation
- Progress bar with seek functionality
- Responsive design
- Animated GIF indicator during playback
- Song list with individual play buttons

## Setup Instructions

1. Make sure you have the following files in your project directory:
   - `index.html` - Main HTML file
   - `style.css` - Stylesheet
   - `script.js` - JavaScript functionality
   - `songs/` folder with your MP3 files (1.mp3, 2.mp3, etc.)

2. Add the following images to your project root:
   - `logo.jpg` - Spotify logo (50x50px recommended)
   - `Cover1.jpg` - Album cover image (200x200px recommended)
   - `Plaaying.gif` - Playing animation GIF (42x42px recommended)
   - `Bj.jpg` - Background image for the main container

## How to Get Images

### Option 1: Create Simple Placeholder Images
You can create simple colored rectangles as placeholders using any image editor.

### Option 2: Download Free Images
- **Logo**: Search for "music logo" or "spotify icon" on free image sites
- **Album Covers**: Use any square image (200x200px)
- **Playing GIF**: Search for "music equalizer gif" or "sound wave gif"
- **Background**: Use any dark atmospheric image

### Recommended Image Sites:
- Unsplash.com (free high-quality images)
- Pexels.com (free stock photos)
- Flaticon.com (free icons)

## How to Run

Simply open `index.html` in your web browser.

## Customization

Edit the `songs` array in `script.js` to add your own songs:

```javascript
let songs = [
    { songName: "Your Song Name", filePath: "songs/1.mp3", coverPath: "Cover1.jpg" },
    // Add more songs...
];
```

## Browser Compatibility

Works on all modern browsers that support HTML5 audio.

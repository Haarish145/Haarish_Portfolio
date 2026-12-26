# Mohamed Haarish K | Portfolio

Dark, futuristic portfolio website built with React and Vite.

## Features
- Auto-playing intro with background music
- Hologram scan and 3D portal photo animations
- Animated 3D art for each section, including a draggable Earth
- Popups for projects, experience, activities and certificates, with image viewer
- Spoken self introduction (browser speech voice)
- Menu that appears while scrolling

## Tech stack
React, Vite, CSS 3D animations, Canvas, d3-geo, topojson-client, world-atlas

## Run locally
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open http://localhost:5173

## Build and deploy
    npm run build

Upload the `dist` folder to Netlify (https://app.netlify.com/drop) or any static host.

## Edit content
| What | Where |
|---|---|
| Skills, projects, education, other text | `src/data.js` |
| GitHub and hosting links | `links` in `src/data.js` |
| Activity popup text | `activityDetails` in `src/data.js` |
| Self introduction voice text | `INTRO` in `src/audio.js` |
| Contact details, header text | `src/main.jsx` |
| Home photo, contact photo | `public/me.jpg`, `public/contact.jpg` |
| Background music | `public/bgm.mp3` |

## Popup images
Add JPG files numbered from 1 to 6.

| Folder | File names |
|---|---|
| `public/projects` | `controltower1.jpg`, `insurance1.jpg`, `medivoice1.jpg` |
| `public/experience` | `experience1.jpg` |
| `public/activities` | `hackathon1.jpg`, `bootcamp1.jpg`, `forage1.jpg` |
| `public/certs` | `abap.jpg`, `cap.jpg`, `genai.jpg`, `joule.jpg`, `aws.jpg`, `data.jpg` (one each) |

## Notes
- Browsers may block music until the first click or key press.
- Everything in `public` is visible to anyone once deployed. Hide personal IDs in certificates and screenshots.
- Music file: from Freesound community. Check its licence and credit requirement before publishing.

## Project structure
    src/
      main.jsx          page layout and sections
      data.js           content
      Intro.jsx         opening animation
      Photo.jsx         home photo scan effect
      ContactPhoto.jsx  contact photo effect
      Art.jsx           section animations
      Earth.jsx         3D Earth, click Trichy to open the map
      IndiaMap.jsx      India, Trichy district, Thuvarankurichi
      mapData.js        India, Tamil Nadu, Trichy outlines
      town.js           Thuvarankurichi outline (traced from Google Maps)
      ProjectViewer.jsx project, experience, activity popups
      CertViewer.jsx    certificate popup
      Nav.jsx           menu
      Voice.jsx         intro voice button
      audio.js          music and speech
      style.css         styles

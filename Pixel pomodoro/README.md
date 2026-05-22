# Pixel Pomodoro

A soft pixel-art Pomodoro timer made for relaxing study sessions to keep you in focus.

About the project

Pixel Pomodoro is a single-page Pomodoro timer built with vanilla HTML, CSS and JavaScript. I wanted it to feel calm, playful and handcrafted instead of looking like a typical productivity dashboard, therefore the cat.

The app uses soft colors, pixel-inspired visuals, small animations and a companion cat to keep you motivated, its like a study buddy :)

Running locally
Option 1: VS Code Live Server (recommended)
Open the project folder in VS Code
Install the Live Server extension if needed
Right click index.html
Click Open with Live Server

The app should open at:

http://127.0.0.1:5500

Live Server is recommended because the project uses JavaScript modules (type="module"), which browsers usually block over file://.

Option 2: Any local server

Using Python:

python3 -m http.server 5500

Or using Node:

npx serve .

Then open:

http://localhost:5500

# Project structure
pixel-pomodoro/
├── index.html
├── README.md
├── ANSWERS.md
├── css/
│   ├── tokens.css
│   ├── reset.css
│   ├── layout.css
│   ├── components.css
│   ├── decorations.css
│   └── animations.css
└── js/
    ├── app.js
    ├── timer.js
    ├── settings.js
    ├── history.js
    ├── audio.js
    └── decorations.js


# Features
Custom focus and break durations
Start, pause, resume, and reset controls
Pixel-style countdown timer with soft digit animations
Automatic focus and break cycling
Session history saved for the current day
localStorage persistence for settings and completed sessions
Sparkle effects and subtle transitions
Animated pixel cat companion
Floating clouds and stars in the background
Keyboard shortcuts
Responsive layout for desktop and mobile
Reduced motion support
Built with
Vanilla HTML
Vanilla CSS
Vanilla JavaScript (ES Modules)
Web Audio API
localStorage
Google Fonts (Press Start 2P and Nunito)

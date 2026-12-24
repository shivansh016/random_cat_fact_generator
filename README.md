# 🐱 Random Cat Fact Generator

A simple, interactive web app that fetches and displays random cat facts with a single click—complete with a background illustration and a button sound effect.

## 🚀 Live Demo
**[View Live Site](https://shivansh016.github.io/random_cat_fact_generator/)**

## ✨ Features
- Fetches fresh random cat facts from the [Cat Fact Ninja API](https://catfact.ninja/) using `axios` and `async/await`
- Clean, centered card layout with a fixed button position regardless of fact length
- Interactive click sound effect using the JavaScript `Audio` API
- Basic error handling with a user-friendly fallback message if the API request fails

## 🛠️ Tech Stack
- **HTML5** – Page structure
- **CSS3** – Flexbox centering, background styling, and card layout
- **JavaScript (ES6+)** – DOM manipulation, `async/await`, `try/catch`, and Audio playback
- **Axios** – HTTP client for making API requests (via CDN)
- **GitHub Pages** – Free static site hosting

## 📂 Project Structure
```text
├── index.html        # Main HTML file
├── style.css         # Stylesheet (update name if different)
├── async.js          # JavaScript logic & Axios API call
├── cat-bg.jpg        # Background image (update name if different)
└── tigerRoar.mp3     # Button click sound (update name if different)

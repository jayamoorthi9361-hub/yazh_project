<!-- Use this file to provide workspace-specific custom instructions to Copilot -->

# 🌹 Our Love Story - Premium Website

## Project Overview

This is a beautiful, interactive React website celebrating your love story. It features premium animations, smooth scrolling, parallax effects, and heartfelt designs using React 19 with Vite.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          - Sticky navigation with music toggle
│   ├── Hero.jsx            - Full-screen welcome hero
│   ├── About.jsx           - About her section
│   ├── Timeline.jsx        - Relationship timeline
│   ├── Gallery.jsx         - Memory photo gallery with zoom
│   ├── Reasons.jsx         - Flip cards with reasons
│   ├── LoveLetter.jsx      - Glassmorphism letter
│   ├── FutureDreams.jsx    - Future dreams section
│   └── Surprise.jsx        - Final button with confetti
├── assets/
│   ├── photos/             - Photo assets (placeholders)
│   ├── music/              - Background music
│   └── icons/              - Icon assets
├── App.jsx                 - Main component with floating hearts
├── main.jsx                - React entry point
└── index.css               - Global styles and animations
```

## Technology Stack

- **React 19.2.6** - UI library
- **Vite 8.0.12** - Build tool and dev server
- **CSS3** - Animations and styling
- **JavaScript ES6+** - Modern syntax

## Color Theme

- Primary: `#ff4d6d` - Pink/Red
- Secondary: `#ff8fa3` - Light Pink
- Background: `#fff5f7` - Light Cream
- Text: `#2d3436` - Dark Gray

## Key Features Implemented

✅ **Animations & Effects**
- Floating hearts
- Smooth scrolling
- Flip card animations
- Confetti celebration
- Zoom effects on photos
- Parallax-like scrolling

✅ **Interactive Components**
- Music toggle button
- Clickable gallery with modals
- Flip cards for reasons
- Smooth navigation

✅ **Styling**
- Glassmorphism cards
- Gradient backgrounds
- Responsive design
- Mobile-friendly layout

## Development Commands

- `npm run dev` - Start development server on http://localhost:5173/
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Setup Instructions

1. Navigate to project: `cd Yazl`
2. Start dev server: `npm run dev`
3. Open browser: http://localhost:5173/
4. Customize content in component files

## Customization Guidelines

### 1. Personalize Content

Edit each component file to include:
- Real names and personal details
- Actual memories and descriptions
- Personal reasons for loving each other
- Shared dreams and future plans
- Personalized love letter

### 2. Add Photos

1. Replace placeholder emoji photos with real images
2. Place images in `src/assets/photos/`
3. Update component imports and usage

### 3. Add Background Music

1. Place audio file in `src/assets/music/`
2. Update Navbar.jsx to load and control music
3. Toggle with 🎵 button

### 4. Modify Colors

Update CSS variables in `index.css`:
```css
:root {
  --primary: #ff4d6d;
  --secondary: #ff8fa3;
  --bg: #fff5f7;
  --text: #2d3436;
}
```

## Best Practices

- Keep animations smooth with CSS transitions
- Use semantic HTML
- Maintain mobile responsiveness
- Test on multiple browsers
- Optimize images for web

## Performance Notes

- Floating hearts created/removed dynamically
- CSS animations for better performance
- Lazy loading on scroll
- All components optimized

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Notes for Development

- This is a personal project celebrating your unique love story
- Feel free to customize every aspect
- No external databases or APIs required
- All styling is CSS-based for better performance
- Components are self-contained and reusable

---

**"Every Love Story is Beautiful, But Ours is My Favorite ❤️"**

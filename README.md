# 🌹 Our Love Story - Premium Website

A beautiful, interactive React website celebrating your love story. Created with premium animations, smooth scrolling, parallax effects, and heartfelt designs.

## 🎨 Features

- **Hero Section**: Full-screen gradient background with welcome message
- **About Her**: Photo showcase with personal description
- **Timeline**: Interactive journey through key moments in your relationship
- **Memory Gallery**: Clickable photo gallery with zoom effects and memory descriptions
- **Reasons Why I Love You**: Flip cards revealing reasons for your love
- **Love Letter**: Glassmorphism-designed heartfelt letter section
- **Future Dreams**: Vision cards for your together future
- **Surprise Button**: Confetti animation with final message
- **Floating Hearts**: Continuous floating heart animation throughout the page
- **Sticky Navigation**: Easy navigation between sections
- **Music Toggle**: Background music control
- **Fully Responsive**: Mobile-friendly design

## 🎨 Color Scheme

- **Primary**: #ff4d6d (Pink Red)
- **Secondary**: #ff8fa3 (Light Pink)
- **Background**: #fff5f7 (Light Background)
- **Text**: #2d3436 (Dark Text)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          - Navigation and music toggle
│   ├── Hero.jsx            - Welcome hero section
│   ├── About.jsx           - About her section
│   ├── Timeline.jsx        - Story timeline events
│   ├── Gallery.jsx         - Memory photo gallery
│   ├── Reasons.jsx         - Reasons why I love you cards
│   ├── LoveLetter.jsx      - Special love letter
│   ├── FutureDreams.jsx    - Future dreams section
│   └── Surprise.jsx        - Final surprise with confetti
├── assets/
│   ├── photos/             - Photo placeholders (replace with real photos)
│   ├── music/              - Background music (optional)
│   └── icons/              - Icon assets
├── App.jsx                 - Main app component with floating hearts
├── main.jsx                - React entry point
└── index.css               - Global styles and animations
```

## 🚀 Getting Started

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd Yazl
   ```

2. **Dependencies are already installed**, but you can reinstall if needed:
   ```bash
   npm install
   ```

### Running the Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

## ✨ Premium Effects Included

- ✅ **Floating Hearts Animation** - Continuous heart animations floating up
- ✅ **Smooth Scrolling** - Elegant page scrolling behavior
- ✅ **Parallax Sections** - Depth effect on certain sections
- ✅ **Photo Hover Effects** - Zoom on gallery photos
- ✅ **Card Flip Animation** - Reasons cards flip on click
- ✅ **Confetti Animation** - Celebration effect on final button
- ✅ **Glassmorphism Design** - Modern glass effect cards
- ✅ **Music Toggle** - Control background music (with 🎵 button)
- ✅ **Mobile Responsive** - Works on all devices

## 🎯 Customization Guide

### 1. Replace Placeholder Photos

- Add real photos to `src/assets/photos/`
- Update Gallery.jsx to import and use real images
- Add your photos to the About section

### 2. Update Personal Content

Edit each component to include:
- Your actual names and details
- Real memories and descriptions
- Personal reasons why you love each other
- Your shared future dreams
- Personalized love letter

### 3. Add Background Music

1. Place an audio file in `src/assets/music/`
2. Update Navbar.jsx to load and play the music
3. Music will toggle with the 🎵 button

### 4. Modify Colors

Change the CSS variables in `index.css`:
```css
:root {
  --primary: #ff4d6d;      /* Main pink color */
  --secondary: #ff8fa3;    /* Light pink */
  --bg: #fff5f7;           /* Background */
  --text: #2d3436;         /* Text color */
}
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🔧 Technologies Used

- **React 19** - UI library
- **Vite 8** - Build tool and dev server
- **CSS3** - Styling with animations
- **JavaScript ES6+** - Modern JavaScript

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 💡 Tips

1. **First Time Setup**: All dependencies are already installed. Just run `npm run dev`
2. **Smooth Scrolling**: Click any navigation button to smoothly scroll to sections
3. **Gallery Interaction**: Click any photo in the gallery to see the memory description
4. **Flip Cards**: Click "Reasons Why I Love You" cards to reveal descriptions
5. **Confetti Celebration**: Click "Open My Heart" button to trigger confetti animation

## 🌟 Performance Tips

- The site uses CSS animations for smooth performance
- Floating hearts are created and removed dynamically
- Lazy loading on scroll triggers animations
- All components are optimized for fast rendering

## 📧 Notes

This is a personal, heartfelt project meant to celebrate your unique love story. Feel free to customize every aspect to make it truly yours!

---

Made with ❤️ for your special someone.

**"Every Love Story is Beautiful, But Ours is My Favorite" ❤️**

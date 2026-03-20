# Blockscout AI Agents Website

A modern, responsive landing page for Blockscout AI Agents built with Vite, React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 **Animated Background**
- Three animated gradient blobs with smooth color transitions
- Blobs float continuously with independent timing
- Smooth gradient overlay that fades from hero section to white background
- No jarring transitions between sections

### 🎯 **Key Sections**
1. **Header** - Responsive navigation with smooth scroll
2. **Hero** - Eye-catching section with animated background and interactive prompt copy button
3. **How It Works** - Visual flow diagram showing the 4-step integration process
4. **What You Get** - Feature cards highlighting key benefits
5. **Footer** - Links and copyright information

### 📱 **Fully Responsive**
- Mobile-first design approach
- Breakpoints optimized for all screen sizes
- Collapsible navigation on mobile
- Grid layouts adapt seamlessly
- Touch-friendly interactive elements

### ⚡ **Performance**
- Built with Vite for lightning-fast HMR (Hot Module Replacement)
- Optimized CSS animations using GPU acceleration
- Tree-shaking and code splitting
- Minimal bundle size

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design Implementation

### Animation Details

The hero section features three animated blobs:

- **Blob 1** (Blue #2b6cb0)
  - Float animation: 20s cycle
  - Color shift: 15s cycle
  - Position: Left side, slightly above center

- **Blob 2** (Light Blue #4299e1)
  - Float animation: 25s cycle
  - Color shift: 18s cycle
  - Position: Right side, top

- **Blob 3** (Medium Blue #3182ce)
  - Float animation: 22s cycle
  - Color shift: 22s cycle
  - Position: Center-left, lower

### Smooth Background Transition

The animated background uses a gradient overlay that:
- Keeps blobs visible in the hero section
- Gradually fades to white as you scroll down
- Creates a seamless visual transition
- Background continues across entire page but is only visible at the top

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 7
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── components/
│   ├── AnimatedBackground.tsx    # Animated blob background
│   ├── AnimatedBackground.css    # Animation styles
│   ├── Header.tsx                # Navigation header
│   ├── Hero.tsx                  # Hero section with prompt
│   ├── HowItWorks.tsx            # Process flow diagram
│   ├── WhatYouGet.tsx            # Feature cards
│   └── Footer.tsx                # Footer with links
├── App.tsx                       # Main app component
├── index.css                     # Global styles & Tailwind
└── main.tsx                      # App entry point
```

## 🎯 Key Features Explained

### Copy Prompt Button
- Click to copy the integration prompt to clipboard
- Visual feedback with "Copied!" message
- Auto-resets after 2 seconds

### Smooth Scroll Navigation
- Header navigation links scroll smoothly to sections
- Proper offset for fixed header
- Works on all browsers

### Responsive Grid
- Feature cards: 1 column (mobile) → 2 columns (tablet) → 4 columns (desktop)
- Flow diagram stacks vertically on mobile
- Optimized spacing for all screen sizes

## 🎨 Color Palette

- **Primary Blue**: #2b6cb0
- **Light Blue**: #4299e1
- **Medium Blue**: #3182ce
- **Gray Text**: #718096
- **Dark Text**: rgba(16, 17, 18, 0.8)
- **Border**: #e2e8f0
- **Background**: #f7fafc

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Tailwind CSS
Configuration in `tailwind.config.js` includes:
- Custom font family (Inter)
- Content paths for purging unused styles
- Extended theme options

### Vite
Configuration in `vite.config.ts` includes:
- React plugin with SWC
- Build optimizations
- Dev server settings

## 🌐 Deployment

Build the project for production:

```bash
npm run build
```

The built files will be in the `dist` directory. Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Use `gh-pages` branch
- **Any static hosting**: Upload `dist` folder

## 📄 License

© 2026 Blockscout. All rights reserved.

## 🔗 Links

- [Blockscout](https://blockscout.com)
- [Blockscout EaaS](https://eaas.blockscout.com)
- [Agents Documentation](https://agents.blockscout.com)

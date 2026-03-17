# Dipak Pawar - Portfolio Website

A **futuristic, high-converting portfolio website** showcasing the professional experience, skills, and achievements of Dipak Pawar, a Frontend Developer & Software Engineer.

## ✨ Features

- 🎯 **Engaging Splash Screen** - 1.5-second animated intro with monogram and loading bar
- 🎨 **Futuristic Design** - Glassmorphism, gradient meshes, and animated particle background
- ⚡ **Smooth Animations** - Framer Motion-powered scroll interactions and hover effects
- 📱 **Fully Responsive** - Perfect on mobile (360px), tablet (768px), and desktop (1280px+)
- 🏆 **Experience Showcase** - Accordion-style expandable career timeline with metrics
- 🛠️ **Skills Display** - Organized technical expertise by category
- 💼 **Projects Section** - Featured project (GiveX India) with 1,000+ active users
- 🎓 **Education Timeline** - Academic background from three institutions
- 🏅 **Awards & Recognition** - Highlight professional achievements
- 📄 **Downloadable Resume** - Print-friendly and download-ready resume page
- ♿ **Accessibility** - WCAG compliant with prefers-reduced-motion support
- 🔍 **SEO Optimized** - Proper metadata and Open Graph tags

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- Git (optional, for version control)

### Installation

1. **Clone or download the project**
   ```bash
   # If using GitHub
   git clone <repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - The portfolio will load with the splash screen animation

## 📦 Build & Deploy

### Local Build
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Click **"Publish"** in the v0 UI
2. Connect your GitHub repository (optional)
3. Vercel automatically deploys on push

### Deploy Elsewhere
```bash
npm run build
# Deploy the `.next` folder to your hosting platform
```

## 📋 Project Structure

```
app/
├── page.tsx                 # Main portfolio page
├── layout.tsx               # Root layout with SEO metadata
├── globals.css              # Global styles
└── resume/
    └── page.tsx             # Downloadable resume page

components/
├── animated-background.tsx  # Canvas particle animation
├── splash-screen.tsx        # Opening animation
├── hero-section.tsx         # Hero introduction
├── experience-section.tsx   # Career timeline
├── skills-section.tsx       # Technical skills
├── projects-section.tsx     # Featured projects
├── awards-section.tsx       # Recognition
├── education-section.tsx    # Academic background
├── footer-section.tsx       # Contact information
└── scroll-spy.tsx           # Navigation and progress

resume-data.json            # Centralized resume content
```

## 🎨 Sections Overview

### 1. **Hero Section**
- Professional name and title
- Engaging summary
- Key metrics (10+ projects, 2+ years experience, 1,000+ users)
- Call-to-action buttons (View Experience, Download Resume)

### 2. **Experience Section**
- 3 career positions with accordion expand/collapse
- Detailed bullet points for each role
- Top 3 impact highlights cards
- Key metrics dashboard

### 3. **Skills Section**
- 5 organized categories:
  - Languages: JavaScript, TypeScript
  - Frontend: React, Next.js, Angular, TailwindCSS, Material UI, ShadCN
  - Backend: Node.js, Express, REST APIs, Socket.IO
  - Databases: MongoDB, SQL
  - Tools: Git, Firebase, Google Analytics, NextAuth
- Full stack proficiency summary

### 4. **Projects Section**
- Featured project: GiveX India
- 1,000+ active users at scale
- Technology stack showcase
- Context about 10+ total projects completed as lead

### 5. **Awards Section**
- 2 professional awards
- Recognition details
- Achievement metrics

### 6. **Education Section**
- 3 educational institutions
- Qualifications and focus areas
- 9+ years of education overview

### 7. **Contact & Footer**
- Email, phone, location
- Social media links (GitHub, LinkedIn)
- Call-to-action for inquiries

## 🎯 How to Use

### Viewing the Portfolio
1. **Home Page** (`/`):
   - Displays splash screen on first load
   - Shows full portfolio with all sections
   - Scroll to explore or use navigation dots (desktop)

2. **Resume Page** (`/resume`):
   - Click "Download Resume" button in hero section
   - Print-friendly layout for PDF export
   - Download as text file

### Navigation
- **Scroll**: Smooth scrolling through sections
- **Navigation Dots** (Desktop): Right-side dots for quick navigation
- **Progress Bar**: Top bar shows scroll progress
- **Mobile**: Scroll indicator at bottom-left

## 🔧 Customization

### Updating Resume Content
Edit `resume-data.json` to update:
- Experience entries
- Skills and technologies
- Projects and achievements
- Education background
- Awards and recognition

```json
{
  "basics": {
    "name": "Your Name",
    "title": "Your Title",
    "email": "your.email@example.com",
    // ... more fields
  },
  "experience": [
    // Add/edit job positions
  ],
  // ... other sections
}
```

### Changing Colors
Modify TailwindCSS color classes in components:
```tsx
// Change indigo-400 to your preferred color
bg-gradient-to-r from-indigo-400 to-purple-400
```

Default theme uses **Indigo and Purple** gradients.

### Adjusting Animations
Edit Framer Motion variants in components:
```tsx
// Change animation duration
transition={{ duration: 0.6 }} // 600ms

// Adjust stagger effect
transition={{ staggerChildren: 0.2 }}
```

### Modifying Sections
Each section is a standalone component. To:
- **Add a section**: Create new component and import in `app/page.tsx`
- **Remove a section**: Delete component and remove import
- **Reorder sections**: Reorder imports in `app/page.tsx`

## 🎬 Animation Details

### Splash Screen (1.5 seconds)
- Animated monogram "DP"
- Smooth loading bar
- Cinematic transition

### Background Animation
- Canvas-based particle system
- 60 particles on desktop, 30 on mobile
- Drifting particles with glow effect
- Subtle connecting lines
- Animated grid overlay

### Scroll Animations
- Sections fade in on scroll
- Staggered children animations
- Hover effects with glows and scales
- Smooth color transitions

## ♿ Accessibility

- ✓ WCAG AA compliant contrast ratios
- ✓ Semantic HTML structure
- ✓ Keyboard navigation support
- ✓ Respects `prefers-reduced-motion` setting
- ✓ Descriptive link text and ARIA labels
- ✓ Screen reader friendly

## 📱 Responsive Design

| Breakpoint | Width | Features |
|-----------|-------|----------|
| Mobile | 360-767px | Single column, stacked cards, 30 particles |
| Tablet | 768-1023px | 2-column layouts, full animations |
| Desktop | 1280px+ | Multi-column, navigation dots, 60 particles |

## 🚀 Performance

- ⚡ Next.js optimizations (Image, Link, Font)
- 🎯 Lazy loading for sections
- 📦 Minimal dependencies (Framer Motion, shadcn/ui, Lucide)
- 🎨 Canvas-based animations (60fps target)
- 📊 Optimized bundle size (~200KB gzipped)

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | React framework with App Router |
| **React 19.2** | UI library |
| **TypeScript** | Type safety |
| **TailwindCSS 4** | Styling and responsive design |
| **Framer Motion** | Smooth animations and interactions |
| **shadcn/ui** | Accessible UI components |
| **Lucide React** | Icon library |
| **Canvas API** | Particle background animation |

## 📚 Documentation

- **PROJECT_STRUCTURE.md** - Detailed project layout and features
- **Resume Data Format** - JSON schema in `resume-data.json`

## 🤝 Contributing

To customize this portfolio for yourself:

1. **Fork or download** the project
2. **Edit `resume-data.json`** with your information
3. **Customize colors** in component files
4. **Deploy** to Vercel or your hosting platform
5. **Share** your portfolio URL

## 📄 License

This project is provided as-is for personal use. Feel free to customize and deploy for your own portfolio.

## 🙋 Support

For issues or questions:
1. Check `PROJECT_STRUCTURE.md` for detailed information
2. Review component files for customization options
3. Check browser console for any errors
4. Ensure Node.js version 18+ is installed

## 🎉 Credits

- **Built with**: Next.js, Framer Motion, TailwindCSS
- **Icons**: Lucide React
- **Components**: shadcn/ui
- **Hosted on**: Vercel
- **For**: Dipak Pawar, Frontend Developer & Software Engineer

---

## 📊 Portfolio Statistics

- **Experience**: 2+ years as Frontend Developer
- **Projects Completed**: 10+
- **Projects Led**: 3
- **Active Users (Largest Project)**: 1,000+
- **Code Optimization**: 25% reduction in complexity
- **Productivity Increase**: 15%
- **Educational Background**: 3 institutions
- **Awards**: 2 professional recognitions

---

**Last Updated**: March 2025
**Version**: 1.0.0

Happy coding! 🚀

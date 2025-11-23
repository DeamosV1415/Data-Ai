# Data AI Activator Website - Design Guide

## Design Theme
This website uses a modern **dark theme** inspired by contemporary tech aesthetics with:
- Deep black backgrounds (#0A0A0B, #111112)
- Bright blue accent color (#2E9FD9) for CTAs and highlights
- High contrast white text on dark backgrounds
- Subtle glow effects and hover animations
- Professional, clean typography

## Color System

### Primary Colors
- `--bg-dark: #0A0A0B` - Main background
- `--bg-dark-secondary: #111112` - Secondary background
- `--bg-card: #1A1A1C` - Card backgrounds
- `--text-primary: #FFFFFF` - Primary text
- `--text-secondary: #B8B8B8` - Secondary text
- `--accent-blue: #2E9FD9` - Primary accent (buttons, links, highlights)

### Usage Rules
- Use dark backgrounds for all sections
- White text for headings and important content
- Gray text for body copy and descriptions
- Blue accent ONLY for CTAs, links, and interactive elements
- Maintain high contrast for readability

## Typography
- **Headings**: Bold, large sizes (clamp() for responsiveness)
- **Body**: Regular weight, good line-height (1.6) for readability
- **Buttons**: Lowercase text, SF Mono font, medium weight

## Components

### Reusable Components

#### 1. ServiceCard
Location: `/app/frontend/src/components/ServiceCard.jsx`

**How to add more services:**
```javascript
// In Home.jsx, add to services array:
{
  id: 5,
  icon: <YourIcon size={36} />,
  title: 'Your Service Name',
  description: 'Your service description here...'
}
```

#### 2. FounderCard
Location: `/app/frontend/src/components/FounderCard.jsx`

**How to add more founders:**
```javascript
// In About.jsx, add to founders array:
{
  id: 2,
  name: 'Founder Name',
  role: 'Position/Title',
  bio: 'Brief bio...',
  imageUrl: 'https://your-image-url',
  linkedIn: 'https://linkedin.com/...',
  twitter: 'https://twitter.com/...'
}
```

## Pages

### 1. Home Page
- Hero section with animated background
- Trusted by section (update company names as needed)
- Services grid (4 services currently)
- CTA section

### 2. About Page
- Hero section
- Company story (update text in About.jsx)
- Values section (Mission, Vision, Excellence)
- Founder section

### 3. Contact Page
- Hero section
- Contact information (email, phone, address)
- Contact form (currently mock submission)
- Embedded Google Map

## Key Features

### Animations
- Hover effects on cards (lift + glow)
- Button hover effects (scale + shadow)
- Smooth transitions throughout
- Animated gradient backgrounds

### Responsive Design
- Fully responsive on desktop, tablet, and mobile
- Mobile hamburger menu
- Flexible grid layouts
- Proper spacing on all screen sizes

### Accessibility
- High contrast ratios
- Semantic HTML
- Proper focus states
- ARIA labels where needed

## How to Customize

### Change Accent Color
Update in `/app/frontend/src/App.css`:
```css
--accent-blue: #YOUR_COLOR;
--accent-blue-hover: #YOUR_HOVER_COLOR;
```

### Update Contact Information
Edit in `/app/frontend/src/components/Footer.jsx` and `/app/frontend/src/pages/Contact.jsx`

### Add More Services
Edit the `services` array in `/app/frontend/src/pages/Home.jsx`

### Add More Founders
Edit the `founders` array in `/app/frontend/src/pages/About.jsx`

### Update Company Story
Edit text in `/app/frontend/src/pages/About.jsx` in the story section

## Tech Stack
- React 19
- React Router
- Lucide React (icons)
- CSS3 (custom styling)
- Shadcn UI components available

## Current Status
- ✅ Frontend fully functional
- ✅ All pages responsive
- ✅ Contact form with mock submission (saves data locally)
- ⏳ Backend not implemented yet

## Next Steps (Optional)
1. Implement backend for contact form
2. Add database integration
3. Add more pages (Services detail pages, Blog, etc.)
4. Add more interactive elements
5. Integrate analytics

---

**Note**: This is a frontend-only implementation. The contact form currently uses mock submission and saves data locally in the browser.

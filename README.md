# Harsh Kumar - Professional Portfolio

A modern, recruiter-focused portfolio website built with React, TypeScript, and Tailwind CSS. Designed to maximize chances of getting shortlisted for full-stack and backend engineering roles.

## 🌟 Features

- **Modern Dark Theme**: Professional dark UI with gradient accents
- **Fully Responsive**: Mobile-first design, optimized for all devices
- **High Performance**: <200ms load times, optimized images and code splitting
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Smooth Animations**: Subtle transitions and scroll animations
- **Component-Based Architecture**: Reusable, maintainable React components
- **TypeScript**: Full type safety for robust code quality

## 📁 Project Structure

```
HarshKumar-Portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── Navigation.tsx    # Sticky navigation bar
│   │   ├── Hero.tsx          # Landing section
│   │   ├── About.tsx         # About section
│   │   ├── Projects.tsx      # Projects showcase
│   │   ├── Experience.tsx    # Work experience
│   │   ├── Skills.tsx        # Skills & achievements
│   │   ├── Contact.tsx       # Contact form
│   │   └── Footer.tsx        # Footer
│   ├── data/
│   │   └── portfolio.ts      # Portfolio content & data
│   ├── hooks/
│   │   └── useAnimation.ts   # Custom animation hooks
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind CSS config
├── postcss.config.js         # PostCSS config
└── package.json              # Dependencies
```

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, CSS Animations
- **Build Tool**: Vite
- **Icons**: Lucide React
- **SEO**: Meta tags, Open Graph, JSON-LD

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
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

## 📋 Sections Included

1. **Navigation**: Sticky navbar with mobile menu and resume download
2. **Hero**: Eye-catching headline, CTA buttons, social links, and quick stats
3. **About**: Personal story, education, background, and quick facts
4. **Projects**: Featured projects with:
   - Problem statement
   - Solution approach
   - Key metrics and impact
   - Tech stack
   - GitHub and demo links
5. **Experience**: Timeline view of internship with achievements and tech used
6. **Skills**: Categorized skills, proficiency levels, and achievements
7. **Contact**: Contact form, email, LinkedIn, GitHub, and resume download
8. **Footer**: Navigation links, social media, and copyright

## 🎨 Design Highlights

- **Gradient Color Scheme**: Blue to Purple gradients for modern feel
- **Glass Morphism**: Semi-transparent cards with backdrop blur
- **Hover Effects**: Smooth transitions and interactive elements
- **Dark Theme**: Easy on eyes, professional appearance
- **Responsive Layout**: Adapts perfectly to all screen sizes

## 📱 Responsive Breakpoints

- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1024px and up

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast compliance

## 🔍 SEO Optimization

- Meta description and keywords
- Open Graph tags for social sharing
- JSON-LD structured data
- XML sitemap ready
- Mobile-friendly design

## 📊 Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## 🎯 Customization

### Update Portfolio Data
Edit `src/data/portfolio.ts` to update:
- Personal information
- Projects
- Experience
- Skills
- Achievements
- Education

### Modify Colors
Update Tailwind config in `tailwind.config.js`:
- Change gradient colors
- Modify theme palette
- Adjust spacing

### Add New Sections
1. Create component in `src/components/`
2. Import in `src/App.tsx`
3. Add to main layout

## 📦 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy the dist/ folder
```

### Netlify
```bash
# Connect GitHub repository and enable auto-deploy
npm run build
```

### GitHub Pages
```bash
npm run build
# Push dist/ folder to gh-pages branch
```

## 🔗 Links to Update

- `personalInfo.github` - GitHub profile URL
- `personalInfo.linkedin` - LinkedIn profile URL
- `personalInfo.email` - Contact email
- `personalInfo.resume` - Resume PDF URL
- Project repository links
- Demo URLs

## 📝 Content Tips for Recruiters

1. **Use Keywords**: Backend, Full-Stack, System Design, APIs, Optimization
2. **Quantify Impact**: "35% performance improvement", "15+ APIs"
3. **Show Architecture Thinking**: MVC, Microservices, Scalability
4. **Highlight Problems & Solutions**: Not just what you built, but why
5. **Include Metrics**: Response times, concurrent users, query optimization

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Tailwind classes not applying?**
- Check `content` paths in `tailwind.config.js`
- Rebuild CSS after adding new files

**TypeScript errors?**
```bash
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or suggestions, create an issue in the repository or reach out via email.

---

**Made with ❤️ for ambitious developers** 🚀

# Quick Start Guide

## 🚀 Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Update Your Information
Edit `src/data/portfolio.ts` and update:
- `personalInfo` - Your name, email, links
- `projects` - Your 3 featured projects
- `experience` - Your internship details
- `achievements` - Your awards and recognition
- `skills` - Your technical skills
- `education` - Your degree and CGPA

### Step 3: Add Your Resume
Place your resume PDF in the `public/` folder and update the path in `src/data/portfolio.ts`:
```typescript
resume: "/resume/your-resume.pdf"
```

### Step 4: Start Development
```bash
npm run dev
```
Visit `http://localhost:3000`

## 📝 Content Optimization

### For Recruiters
Each section is designed to highlight your strategic value:

**Hero Section**
- Clear headline stating your specialization
- Quantifiable achievements upfront
- Strong CTA to encourage exploration

**Projects**
- Lead with problem statement
- Explain your solution approach
- Highlight metrics and impact
- Show tech stack mastery

**Experience**
- Focus on achievements, not just duties
- Use action verbs (Architected, Engineered, Optimized)
- Include quantifiable outcomes

**Skills**
- Group by category for clarity
- Show proficiency levels
- Highlight competitive achievements

## 🎯 Customization Guide

### Change Color Scheme
Update `src/index.css` and `tailwind.config.js`:
```javascript
// Change from blue-purple to your preferred colors
from-blue-500 to-purple-600  // Replace with your colors
```

### Modify Hero Image/Video
Replace the code block section in `src/components/Hero.tsx` with your own visual.

### Add More Projects
Add to `projects[]` array in `src/data/portfolio.ts`:
```typescript
{
  id: "project-id",
  title: "Project Name",
  description: "...",
  // ... other fields
}
```

### Update Navigation Links
Edit `Navigation.tsx` to add/remove sections.

## 📦 Build & Deploy

### Development
```bash
npm run dev  # Runs on port 3000
```

### Production Build
```bash
npm run build  # Creates optimized dist/ folder
```

### Preview Production Build
```bash
npm run preview
```

## 🌐 Deploy Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Connect repository on Vercel
3. Auto-deploys on push
4. Custom domain support

### Option 2: Netlify
1. Push code to GitHub
2. Connect on Netlify
3. Auto-deploy from main branch
4. Free HTTPS and custom domain

### Option 3: GitHub Pages
1. Build: `npm run build`
2. Push `dist/` folder to `gh-pages` branch
3. Enable GitHub Pages in settings

## ✉️ Contact Form Setup (Optional)

To enable the contact form, integrate with EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Add to `src/components/Contact.tsx`:

```typescript
import emailjs from '@emailjs/browser';

emailjs.init('YOUR_PUBLIC_KEY');

const handleSubmit = async (e) => {
  e.preventDefault();
  
  const result = await emailjs.send(
    'SERVICE_ID',
    'TEMPLATE_ID',
    formState,
  );
  
  if (result.status === 200) {
    // Success
  }
};
```

## 🔗 Important URLs to Update

- [ ] `personalInfo.email` - Your email
- [ ] `personalInfo.github` - Your GitHub profile
- [ ] `personalInfo.linkedin` - Your LinkedIn
- [ ] `personalInfo.resume` - Resume PDF path
- [ ] Project GitHub links
- [ ] Project demo links
- [ ] Twitter profile (optional)

## 📊 Performance Checklist

- [ ] Optimize images (< 100KB each)
- [ ] Minify CSS and JavaScript
- [ ] Enable gzip compression
- [ ] Add CDN for faster delivery
- [ ] Set up analytics (Google Analytics)
- [ ] Test on mobile devices
- [ ] Check Lighthouse score (aim for 95+)

## 🎨 Design Best Practices

1. **Colors**: Stick to 2-3 primary colors
2. **Typography**: Use max 2 font families
3. **Spacing**: Maintain consistent padding/margins
4. **Icons**: Use Lucide React consistently
5. **Animations**: Keep them subtle (< 1s duration)
6. **Accessibility**: Test with keyboard navigation

## 📱 Mobile Testing

Test on actual devices or browsers:
- Chrome DevTools Mobile View
- iPhone/iPad Safari
- Android Chrome

## 🐛 Common Issues

**Tailwind Classes Not Working?**
- Check file extensions are .tsx/.ts
- Ensure paths are correct in tailwind.config.js
- Run `npm run build` again

**Images Not Loading?**
- Place images in `public/` folder
- Reference with `/image-name.png`

**Slow Build?**
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`

## 📈 SEO Tips

1. Write compelling meta descriptions
2. Use descriptive project titles
3. Include keywords naturally
4. Add alt text to images
5. Create XML sitemap
6. Submit to Google Search Console

## 🚀 Launch Checklist

- [ ] Update all personal information
- [ ] Add projects with full details
- [ ] Proofread all content
- [ ] Test all links and forms
- [ ] Test on mobile devices
- [ ] Check accessibility (keyboard nav)
- [ ] Verify Lighthouse score
- [ ] Set up analytics
- [ ] Deploy to production
- [ ] Share with recruiters

## 💡 Tips for Maximum Impact

1. **Keywords**: Include technical keywords naturally
2. **Metrics**: Always quantify your achievements
3. **Problems**: Show the problems you solved
4. **Impact**: Highlight the business/user impact
5. **Visuals**: Use consistent design language
6. **Speed**: Ensure fast load times
7. **Mobile**: Perfect mobile experience

---

Need help? Check the full README.md for more details!

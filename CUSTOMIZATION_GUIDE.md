# Portfolio Customization Guide

## How to Update Your Portfolio Content

All portfolio content is stored in `/app/frontend/src/data/mock.js`. Simply edit this file to replace the mock data with your real information.

### 1. Hero Section
```javascript
hero: {
  name: "Your Name",
  title: "Your Title",
  subtitle: "Your tagline",
  description: "Brief description of what you do",
  image: "URL to your hero background image"
}
```

### 2. Projects
Update the projects array with your real projects:
```javascript
projects: [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    technologies: ["Tech1", "Tech2", "Tech3"],
    image: "Project image URL",
    category: "Web Application" // or "Data Science", "Mobile App", etc.
  }
]
```

### 3. About Section
```javascript
about: {
  title: "About Me",
  bio: "Your biography",
  image: "Your photo URL",
  skills: [
    { name: "Skill Name", level: 90 } // level is 0-100
  ],
  experience: [
    {
      role: "Job Title",
      company: "Company Name",
      period: "2020 - Present",
      description: "What you did"
    }
  ]
}
```

### 4. Contact Information
```javascript
contact: {
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  location: "Your City, State",
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername"
  }
}
```

## Design Customization

### Change Colors
Edit `/app/frontend/src/index.css` and replace emerald colors with your preferred color:
- Current: `#10b981` (emerald-500)
- Find and replace all instances with your color code

### Change Logo
Update the logo in `/app/frontend/src/components/Navbar.jsx`:
```javascript
<button className="text-2xl font-bold text-emerald-400">
  AM  {/* Change this to your initials or logo */}
</button>
```

### Add/Remove Sections
Edit `/app/frontend/src/pages/Portfolio.jsx` to add or remove sections.

## Image Guidelines
- Hero background: 1920x1080px or larger
- Project images: 800x600px recommended
- About image: 800x800px or similar

Use free image sources:
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)

## Deployment Ready
This portfolio is completely frontend-based and can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Simply run `yarn build` in the frontend directory and deploy the `build` folder.

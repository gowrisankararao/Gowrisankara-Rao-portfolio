# Penki Gowri Sankara Rao - Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript, featuring the same design aesthetic and animations as Aayush Bharti's portfolio.

## 🚀 Features

- **Modern Design**: Clean, professional design with gradient accents
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: CSS animations and JavaScript interactions
- **Interactive Elements**: Hover effects, scroll animations, and parallax effects
- **Mobile-First**: Optimized for mobile devices with hamburger navigation
- **Performance Optimized**: Fast loading with optimized animations

## 🎨 Design Features

- **Color Scheme**: Dark theme with blue-purple gradients (#667eea to #764ba2)
- **Typography**: Inter font family for modern readability
- **Animations**: Fade-in effects, floating elements, and smooth transitions
- **Interactive Elements**: Hover effects, scroll progress bar, and cursor trail
- **Particle Effects**: Animated background particles in the hero section

## 📱 Sections Included

1. **Hero Section** - Introduction with animated title and call-to-action
2. **About Section** - Personal introduction and availability
3. **Skills Section** - Technical skills organized by category
4. **Experience Section** - Work experience timeline
5. **Projects Section** - Featured projects with descriptions
6. **Education Section** - Academic background
7. **Certificates Section** - Professional certifications
8. **Contact Section** - Contact information and call-to-action
9. **Footer** - Navigation links and social media

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography

## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Basic knowledge of HTML, CSS, and JavaScript (for customization)

### Installation
1. Download or clone the repository
2. Open `index.html` in your web browser
3. The website should load with all animations and functionality

### Local Development
1. Use a local server (like Live Server in VS Code)
2. Make changes to the files
3. Refresh the browser to see updates

## 🎯 Customization Guide

### Personal Information
Edit the following sections in `index.html`:

#### Hero Section
```html
<h2>Hello, I'm [Your Name]</h2>
<p>[Your Title]</p>
<a href="mailto:[your-email@example.com]">[your-email@example.com]</a>
```

#### Contact Information
```html
<span>[Your Email]</span>
<span>[Your Phone]</span>
<span>[Your Location]</span>
```

#### Skills
Update the skill categories and tags in the skills section:
```html
<div class="skill-category">
    <h3>[Category Name]</h3>
    <div class="skill-tags">
        <span>[Skill 1]</span>
        <span>[Skill 2]</span>
    </div>
</div>
```

#### Projects
Add your projects in the projects section:
```html
<div class="project-card">
    <div class="project-image">
        <div class="project-placeholder">
            <i class="[icon-class]"></i>
        </div>
    </div>
    <div class="project-content">
        <h3>[Project Name]</h3>
        <p>[Project Description]</p>
        <div class="project-tech">
            <span>[Technology 1]</span>
            <span>[Technology 2]</span>
        </div>
    </div>
</div>
```

### Styling Customization

#### Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --background-dark: #0a0a0a;
    --background-light: #0f0f23;
}
```

#### Fonts
Change the font family in `styles.css`:
```css
body {
    font-family: '[Your Font]', sans-serif;
}
```

### Adding Images
1. Place your images in an `images/` folder
2. Update the profile placeholder in the hero section:
```html
<div class="hero-image">
    <img src="images/your-photo.jpg" alt="Your Name" class="profile-image">
</div>
```
3. Add CSS for the profile image:
```css
.profile-image {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
}
```

## 📱 Responsive Design

The website is fully responsive and includes:
- Mobile-first design approach
- Hamburger navigation for mobile devices
- Flexible grid layouts
- Optimized typography for all screen sizes

## 🌟 Animation Features

- **Scroll Animations**: Elements fade in as you scroll
- **Hover Effects**: Interactive hover states for cards and buttons
- **Parallax Effects**: Floating elements move at different speeds
- **Typing Effect**: Hero title types out on page load
- **Particle System**: Animated background particles
- **Progress Bar**: Scroll progress indicator at the top

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 Performance Tips

1. **Optimize Images**: Use WebP format and compress images
2. **Minify CSS/JS**: Minify files for production
3. **Lazy Loading**: Implement lazy loading for images if adding many
4. **CDN**: Use CDN for external resources

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch and folder
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to Netlify
2. Your site will be deployed automatically
3. Custom domain can be added in settings

### Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Custom domain support included

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from [Aayush Bharti's Portfolio](https://aayushbharti.in/)
- Font Awesome for icons
- Google Fonts for typography
- Modern CSS techniques and animations

## 📞 Support

If you have any questions or need help customizing your portfolio, feel free to reach out!

---

**Happy Coding! 🎉**



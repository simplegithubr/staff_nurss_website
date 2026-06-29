# Mehfooz Ali - Healthcare Professional Portfolio

A modern, responsive, and multilingual portfolio website for Mehfooz Ali - Staff Nurse & Pediatric Technician with 8+ years of experience. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Multilingual Support**: English, Urdu, and Sindhi with RTL text direction support
- **Modern UI/UX**: Premium glassmorphism effects and smooth animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **SEO Friendly**: Optimized metadata and semantic HTML
- **Performance**: Built with Next.js 15 App Router for optimal performance
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Smooth Animations**: Framer Motion for engaging user experience

## 👨‍⚕️ Professional Profile

**Name**: Mehfooz Ali  
**Profession**: Staff Nurse & Pediatric Technician  
**Experience**: 8+ Years  
**Location**: Karachi, Pakistan  
**Contact**: mehfoozali23@gmail.com | 0309-2941823

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Noto Nastaliq Urdu for Urdu/Sindhi)

## 📁 Project Structure

```
mehfooz-portfolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx         # Professional introduction
│   │   ├── About.tsx        # Professional background
│   │   ├── Timeline.tsx     # Work experience timeline
│   │   ├── Services.tsx     # Areas of expertise
│   │   ├── Statistics.tsx   # Professional milestones
│   │   ├── Testimonials.tsx # Certifications & awards
│   │   ├── Gallery.tsx      # Professional portfolio
│   │   └── Contact.tsx      # Contact information
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Container.tsx
│   │   └── LanguageSwitch.tsx
│   └── layout/              # Layout components
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── utils.ts             # Utility functions
│   └── translations.ts      # Multilingual content
├── types/
│   └── index.ts             # TypeScript types
└── public/
    └── images/              # Static images
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd florence-nurses-day
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🎨 Sections

1. **Hero**: Professional introduction with experience badge and call-to-action
2. **About**: Professional background, objective, and qualifications
3. **Timeline**: 8+ years of work experience across 5 healthcare facilities
4. **Services**: Areas of expertise (Pediatric Care, NICU, ICU, Emergency Care, etc.)
5. **Statistics**: Professional milestones and achievements
6. **Testimonials**: Certifications and awards (Best of Month, NRP, Florence Excellence)
7. **Gallery**: Visual portfolio of healthcare experience
8. **Contact**: Contact form and professional contact information

## 🌐 Language Support

The website supports three languages:
- **English (en)**: Left-to-right
- **Urdu (ur)**: Right-to-left
- **Sindhi (sd)**: Right-to-left

Switch languages using the language selector in the header.

## 🎯 Key Features Implemented

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized images and layouts for all screen sizes

### Animations
- Smooth scroll behavior
- Intersection Observer animations
- Hover effects and transitions
- Floating elements and gradient backgrounds

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Alt text for images

### Performance
- Next.js 15 App Router
- Optimized image loading
- Code splitting
- CSS optimization with Tailwind

## 🎨 Color Palette

- **Primary**: Pink/Red shades (representing healthcare and compassion)
- **Accent**: Blue shades (representing trust and professionalism)
- **Neutral**: Gray shades for text and backgrounds

## 📝 Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  primary: {
    // Your custom colors
  },
  accent: {
    // Your custom colors
  }
}
```

### Adding Content
Edit `lib/translations.ts` to add or modify content in all three languages.

### Replacing Images
Replace image URLs in component files or add your own images to the `public/images/` directory.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👥 Credits

- **Florence Nightingale**: The Lady with the Lamp
- **Nurses Worldwide**: For their dedication and service
- **Images**: Unsplash (placeholder images)

## 📧 Contact

For inquiries or opportunities, please contact:
- **Email**: mehfoozali23@gmail.com
- **Phone**: 0309-2941823
- **Address**: Gulshan-e-Sikandarabad, Street No.2, Block-5 Clifton, Karachi

---

Built with ❤️ by Mehfooz Ali - Staff Nurse & Pediatric Technician

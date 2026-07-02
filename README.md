# Vidya Website

Vidya Overseas Consultancy — a study abroad consultancy website built with React and React Router.

## Features

- ✅ Complete website structure with all pages
- ✅ All navigation routes and links
- ✅ Responsive design for mobile and desktop
- ✅ All social media links (Instagram, YouTube, Facebook, Pinterest, LinkedIn, Twitter)
- ✅ All study destination pages (USA, UK, Canada, Australia, New Zealand, Ireland, Singapore, Dubai)
- ✅ All services pages and sub-pages
- ✅ Contact information for all branches
- ✅ Testimonials section
- ✅ FAQ pages
- ✅ Gallery page
- ✅ About Us, Partner with Us, and other informational pages

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx
│   ├── Header.jsx
│   ├── Header.css
│   ├── Footer.jsx
│   └── Footer.css
├── pages/
│   ├── Home.jsx
│   ├── Home.css
│   ├── AboutUs.jsx
│   ├── Contact.jsx
│   ├── Gallery.jsx
│   ├── FAQ.jsx
│   ├── PartnerWithUs.jsx
│   ├── StudentsFAQs.jsx
│   ├── StudyDestination.jsx
│   ├── Services.jsx
│   ├── Country.jsx
│   ├── StudyDestinations/
│   │   ├── StudyUSA.jsx
│   │   ├── StudyUK.jsx
│   │   ├── StudyCanada.jsx
│   │   ├── StudyAustralia.jsx
│   │   ├── StudyNewZealand.jsx
│   │   ├── StudyIreland.jsx
│   │   ├── StudySingapore.jsx
│   │   ├── StudyDubai.jsx
│   │   └── StudyDestinationPage.css
│   ├── Services/
│   │   ├── ServiceDetails.jsx
│   │   ├── Coaching.jsx
│   │   ├── CoachingDetails.jsx
│   │   ├── Visa.jsx
│   │   ├── VisaDetails.jsx
│   │   ├── Team.jsx
│   │   ├── FreeCounselling.jsx
│   │   ├── TeamDetails.jsx
│   │   ├── ChoosingUniversities.jsx
│   │   ├── Testimonial.jsx
│   │   ├── ApplicationProcess.jsx
│   │   ├── EducationLoan.jsx
│   │   ├── VisaApplicationAssistance.jsx
│   │   ├── PreDepartureSupport.jsx
│   │   └── ServicePage.css
│   ├── Country/
│   │   ├── CountryDetails.jsx
│   │   └── CountryPage.css
│   └── Page.css
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies Used

- React 18
- React Router DOM 6
- Vite (Build tool)
- CSS3 (Custom styling)
- Font Awesome (Icons)

## Social Media Links

All social media links are included in the footer:
- Instagram: https://www.instagram.com/vidyaoverseas
- YouTube: https://www.youtube.com/@vidyaoverseas
- Facebook: https://www.facebook.com/vidyaoverseas
- Pinterest: https://www.pinterest.com/vidyaoverseas
- LinkedIn: https://www.linkedin.com/company/vidyaoverseas
- Twitter/X: https://twitter.com/vidyaoverseas

## Adding Images

The website is set up with placeholders. To add actual images from the original website:

1. **Download images** from your own brand assets using browser developer tools or extensions
2. **Organize images** in the `public/images/` directory (see structure in `IMAGE_GUIDE.md`)
3. **Update components** to reference the image paths (see `IMAGE_GUIDE.md` for examples)

See `IMAGE_GUIDE.md` for detailed instructions on downloading and adding images.

## Design Features

- ✅ Modern gradient color scheme matching the original (Blue: #1e40af, #3b82f6, Orange: #ff6b35)
- ✅ Smooth animations (fade-in, slide-in, pulse, float)
- ✅ Hover effects on all interactive elements
- ✅ Responsive design for all screen sizes
- ✅ Sticky header with scroll effect
- ✅ Beautiful gradient backgrounds
- ✅ Card-based layouts with shadows and transitions

## Notes

- Images are represented with placeholders. Follow `IMAGE_GUIDE.md` to add actual images.
- All routing is functional and matches the original website structure.
- The design is responsive and works on all device sizes.
- All contact information and branch details are included.
- Colors and animations have been updated to match the original website more closely.

## License

This is a clone project for educational purposes.

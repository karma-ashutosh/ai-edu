# AI Course Landing Page

A professional, single-page website for capturing leads for an AI course targeting Bachelor students. Features automatic Google Sheets integration for lead management.

## Features

- **Modern, Professional Design** - Clean gradient hero section, responsive layout
- **Lead Capture Form** - Comprehensive form collecting student information
- **Google Sheets Integration** - Automatic lead storage (100% free)
- **Mobile Responsive** - Works perfectly on all devices
- **No Backend Required** - Uses Google Apps Script as a free backend
- **Easy to Deploy** - Works with GitHub Pages, Netlify, or Vercel

## Quick Start

1. **Set up Google Sheets integration** (5 minutes)
   - Follow the detailed instructions in `SETUP.md`
   - Create a Google Sheet and Apps Script
   - Update the URL in `script.js`

2. **Test locally**
   - Open `index.html` in your browser
   - Submit a test form
   - Check your Google Sheet for the data

3. **Deploy**
   - Upload to GitHub Pages, Netlify, or Vercel
   - Share your URL and start collecting leads!

## Files

- `index.html` - Main landing page structure
- `styles.css` - Professional styling and responsive design
- `script.js` - Form validation and submission handling
- `google-apps-script.js` - Backend script for Google Sheets
- `SETUP.md` - Detailed setup instructions
- `README.md` - This file

## What's Included

### Landing Page Sections
1. **Hero Section** - Attention-grabbing header with course value proposition
2. **Instructor Credentials** - Highlights IIT background and CTO experience
3. **Course Highlights** - Key learning outcomes and technologies
4. **Why This Course** - Benefits for Bachelor students
5. **Registration Form** - Lead capture with validation
6. **Footer** - Contact information

### Form Fields
- Full Name
- Email Address
- Phone Number
- College/University
- Year of Study
- Programming Experience Level
- Motivation (optional)

All submissions are automatically timestamped and saved to Google Sheets.

## Customization

### Change Colors
Edit variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --accent-color: #10b981;
}
```

### Modify Content
Edit text directly in `index.html` - all content is clearly structured with semantic HTML.

### Add Features
- Email notifications when forms are submitted
- Google Analytics tracking
- CAPTCHA for spam protection
- Thank you page redirect

See `SETUP.md` for more customization options.

## Cost

**$0** - Everything is completely free:
- Google Sheets (10M cells free)
- Google Apps Script (free)
- Hosting on GitHub Pages/Netlify/Vercel (free tier)

## Browser Support

Works on all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tech Stack

- Pure HTML5, CSS3, JavaScript (no frameworks needed)
- Google Apps Script (backend)
- Google Sheets (database)

## Support

Questions? Contact: karmav44990@gmail.com

## License

Feel free to use and modify for your own courses or projects.

---

Built for Ashutosh Vishwakarma's AI Course

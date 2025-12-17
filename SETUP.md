# AI Course Landing Page - Setup Instructions

## Overview
This landing page collects student leads for an AI course and automatically saves them to Google Sheets (100% free).

## Files Included
- `index.html` - Main landing page
- `styles.css` - Styling
- `script.js` - Form handling and submission
- `google-apps-script.js` - Backend script for Google Sheets integration
- `SETUP.md` - This file

## Google Sheets Integration Setup

### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "AI Course Leads" (or any name you prefer)
4. Keep this tab open

### Step 2: Open Apps Script Editor
1. In your Google Sheet, click **Extensions** > **Apps Script**
2. This will open a new tab with the Apps Script editor
3. You'll see a default `Code.gs` file

### Step 3: Add the Script Code
1. Delete any default code in the editor
2. Copy the entire contents of `google-apps-script.js` file
3. Paste it into the Apps Script editor
4. Click the save icon (💾) or press `Ctrl+S` / `Cmd+S`
5. Name your project (e.g., "Lead Capture Script")

### Step 4: Deploy as Web App
1. In the Apps Script editor, click **Deploy** > **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Configure the deployment:
   - **Description**: "Lead submission endpoint" (or any description)
   - **Execute as**: Select "Me"
   - **Who has access**: Select "Anyone" (this allows the form to submit data)
5. Click **Deploy**
6. You may need to authorize the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** if you see a warning
   - Click **Go to [Your Project Name] (unsafe)**
   - Click **Allow**
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/...../exec`)

### Step 5: Update Your Website
1. Open `script.js` in a text editor
2. Find this line near the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your Web app URL from Step 4
4. Example:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz.../exec';
   ```
5. Save the file

### Step 6: Test Your Form
1. Open `index.html` in your web browser (double-click the file)
2. Fill out the registration form with test data
3. Click "Register Interest"
4. Check your Google Sheet - you should see a new row with the data!

## Hosting Your Website

### Option 1: GitHub Pages (Free & Recommended)
1. Create a GitHub account if you don't have one
2. Create a new repository (e.g., "ai-course-landing")
3. Upload all files: `index.html`, `styles.css`, `script.js`
4. Go to repository Settings > Pages
5. Under "Source", select "main" branch
6. Your site will be live at: `https://[username].github.io/[repo-name]`

### Option 2: Netlify (Free)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your folder (with all 3 files) onto Netlify
3. Your site goes live instantly with a custom URL
4. You can connect a custom domain if needed

### Option 3: Vercel (Free)
1. Create account at [vercel.com](https://vercel.com)
2. Import your project or drag and drop files
3. Instant deployment with automatic HTTPS

## Viewing Your Leads

All form submissions will appear in your Google Sheet with columns:
- Timestamp
- Name
- Email
- Phone
- College
- Year
- Experience
- Motivation

You can:
- Export to CSV/Excel
- Create charts and analytics
- Set up email notifications (using Google Sheets triggers)
- Share with team members

## Setting Up Email Notifications (Optional)

To get notified when someone submits the form:

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Add this function to your code:
```javascript
function sendEmailNotification(data) {
  var email = 'your-email@gmail.com'; // Replace with your email
  var subject = 'New AI Course Lead: ' + data.name;
  var body = 'New registration received:\n\n' +
             'Name: ' + data.name + '\n' +
             'Email: ' + data.email + '\n' +
             'Phone: ' + data.phone + '\n' +
             'College: ' + data.college + '\n' +
             'Year: ' + data.year + '\n' +
             'Experience: ' + data.experience + '\n' +
             'Motivation: ' + data.motivation;

  MailApp.sendEmail(email, subject, body);
}
```
3. Update the `doPost` function to call this after appending data:
```javascript
// After sheet.appendRow(...) add:
sendEmailNotification(data);
```
4. Replace `'your-email@gmail.com'` with your actual email
5. Save and redeploy (Deploy > New deployment)

## Troubleshooting

### Form doesn't submit
- Make sure you updated the `GOOGLE_SCRIPT_URL` in `script.js`
- Check browser console for errors (F12 > Console tab)
- Verify your Google Apps Script is deployed as "Anyone" can access

### Data not appearing in sheet
- Check if the Apps Script has proper permissions
- Try redeploying the Apps Script with a new deployment
- Make sure the sheet is the active sheet in your spreadsheet

### "not configured" error
- You forgot to update the URL in `script.js`
- Follow Step 5 again

## Customization Tips

### Changing Colors
Edit `styles.css` and modify the `:root` variables at the top:
```css
:root {
    --primary-color: #2563eb;  /* Change this for main color */
    --accent-color: #10b981;   /* Change this for accent color */
}
```

### Adding More Form Fields
1. Add the HTML input in `index.html` inside the form
2. Update `script.js` to include the new field in `formData`
3. Update `google-apps-script.js` to add the column header and append the new field

### Course Content
Edit the text in `index.html` to customize:
- Course highlights
- Instructor credentials
- Pricing (if you want to add it)

## Cost
Everything is completely FREE:
- Google Sheets: Free (up to 10 million cells)
- Google Apps Script: Free
- GitHub Pages/Netlify/Vercel: Free tier includes everything you need

## Support
For questions or issues, contact: karmav44990@gmail.com

## Security Notes
- The Google Apps Script URL is public but only accepts POST requests
- No sensitive data should be collected through this form
- The sheet is private and only accessible to you (the owner)
- Consider adding CAPTCHA if you get spam submissions

---

**You're all set!** Your professional AI course landing page is ready to collect leads. Good luck with your course!

AMITT VERMA | LIFE COACH — WEBSITE

Preview locally:
1. Extract the ZIP folder.
2. Open index.html in a modern browser.

Files:
- index.html: page content and enquiry form
- styles.css: responsive styling and form states
- script.js: mobile navigation and Google Sheets form submission
- assets/amitt-verma-hero.png: website portrait

GOOGLE SHEETS ENQUIRY FORM:
- The form POSTs URL-encoded fields to the Google Apps Script Web App URL configured in script.js.
- Expected field names: name, email, phone, service, message, website (honeypot).
- The Apps Script deployment must be accessible to Anyone and its doPost(e) handler must append these fields to the Enquiries sheet.
- The browser uses a no-cors request to avoid cross-origin preflight. Browsers do not expose the Apps Script response in this mode, so the website can show a dispatch confirmation but cannot independently verify that the row was written. Test by submitting a real test enquiry and checking the Google Sheet.
- If you change the Apps Script deployment URL, update SCRIPT_URL near the top of script.js.

Before publishing:
- Submit a test enquiry and verify that it appears in your Google Sheet.
- Keep the Google Sheet private; only the Apps Script web app should have write access.
- Replace or update any copy as desired. No client testimonials or quantified client results have been fabricated; the progress section describes potential coaching-development areas only.
- Add social profile links, exact coaching credentials, session format, pricing and booking calendar if you want them displayed.

The site uses Google Fonts (DM Sans and Playfair Display) when internet access is available and falls back to system fonts otherwise.

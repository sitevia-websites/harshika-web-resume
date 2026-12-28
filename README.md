# Harshika Madaan — Animated Web Resume

A responsive, static website made with plain HTML, CSS and JavaScript. No framework, build step or paid hosting is required.

## Files

- `index.html` — page structure and content sections
- `styles.css` — colors, fonts, layout, responsive rules and animations
- `script.js` — **the main editable resume data** and the small interactions

## 1. Preview it on your computer

1. Download and unzip this folder.
2. Open the folder in Visual Studio Code.
3. Install the free **Live Server** extension (Extensions panel → search “Live Server”).
4. Right-click `index.html` → **Open with Live Server**.
5. Your browser should open the website. Save a file after editing and refresh if needed.

You can also double-click `index.html`, but Live Server is more reliable while editing.

## 2. Edit the resume

Open `script.js`. At the top, find:

```js
const resume = {
```

Edit the text inside this object. The main fields are:

- `name`, `headline`, `location`, `email`, `linkedin`
- `summary`, `profile`, `interests`
- `experience` — each role has `role`, `company`, `date`, `location`, and `points`
- `education`
- `development` and `certifications`
- `skills`
- `highlights`

To add an experience, copy one complete object inside the `experience: [ ... ]` array, paste it, and edit the values. Keep commas between objects. To remove an item, delete its object and the extra comma if necessary.

**Important:** Replace the LinkedIn placeholder URL with the exact public profile URL before publishing. Check the phone/email and every date for accuracy. The source resume did not provide a specific LinkedIn URL, so the starter uses a placeholder.

## 3. Change the visual design

Open `styles.css`. At the top, edit the CSS variables:

```css
:root {
  --paper: #f4f0e8;   /* background */
  --ink: #1e2b39;     /* dark text */
  --gold: #b18b55;    /* accent */
  --serif: "Playfair Display", Georgia, serif;
  --sans: "DM Sans", Arial, sans-serif;
}
```

The Google Fonts link is in the `<head>` of `index.html`. The page uses Playfair Display and DM Sans. If you want different fonts, choose two from Google Fonts and replace the font link and the `--serif` / `--sans` values.

## 4. Publish free with Cloudflare Pages

### Option A — Direct Upload (quickest)

1. Create or sign in to a Cloudflare account at https://dash.cloudflare.com/
2. Open **Workers & Pages**.
3. Choose **Create application** → **Pages** → **Upload assets** (the exact wording may change).
4. Give the project a name, for example `harshika-resume`.
5. Upload the ZIP file from this project (or drag in the unzipped folder). Cloudflare supports either a ZIP or a folder for dashboard drag-and-drop.
6. Select **Deploy site**. Cloudflare will provide a `*.pages.dev` address.
7. Open that address and test the website on both desktop and mobile.

For later updates, edit your local files and use **Create a new deployment** to upload the updated ZIP/folder again. **Important:** Cloudflare says a Direct Upload project cannot later be switched to Git integration. If you want automatic deployments from GitHub, choose Option B from the beginning.

### Option B — GitHub connection (best for frequent edits)

1. Create a GitHub account if needed, then create a new repository such as `harshika-web-resume`.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root. `README.md` is optional.
3. In Cloudflare Dashboard, go to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
4. Authorize GitHub and select your repository.
5. For a plain HTML/CSS/JS site, use:
   - Framework preset: **None**
   - Build command: `exit 0`
   - Build output directory: `.` (the repository root)
6. Save and deploy. Cloudflare will create a `*.pages.dev` URL.
7. Whenever you push changes to the connected branch, Cloudflare Pages will automatically build and deploy the updated site.

## 5. Before sharing the link

- Test every navigation link.
- Check the email link opens the correct email address.
- Replace the LinkedIn placeholder with the correct profile URL.
- Confirm all dates, descriptions and achievements.
- Open the website on a phone and check that text is readable.
- Consider sharing a PDF resume as an alternative for employers who prefer traditional attachments.

## Notes

- This is a static site: it does not collect or store visitor information.
- The font files load from Google Fonts, so the custom fonts need an internet connection. Fallback fonts are included.
- Animations respect the visitor's reduced-motion accessibility setting.
- Cloudflare dashboard labels can change; use Cloudflare's current Pages documentation if the menu names differ.

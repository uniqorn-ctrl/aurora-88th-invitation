# AURORA — 88th Anniversary Interactive Invitation
For St. Antony's Higher Secondary School, Ammadam, Thrissur.

## Run locally
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open `index.html` in a browser, or use VS Code Live Server.

## Included
- `index.html` — invitation sections and event content
- `style.css` — new aurora-inspired navy, blue, cyan and gold visual style
- `script.js` — invitation opening, music playback controls and scratch-to-reveal interaction
- `assets/audio/ceremony-opening.mp3` — the supplied ceremony music, started when the invitation opens; use the on-screen music button to pause or resume it.
- `assets/images/school-community-1.jpg` and `school-community-2.jpg` — photo crops from page 1 of the supplied invitation PDF
- `assets/images/aurora-poster-reference.jpg` — original poster panel for reference only

## Details used from the supplied PDF
- School: St. Antony's HSS, Ammadam, Thrissur
- Celebration: 88th Anniversary — AURORA
- Theme line: Illuminating Minds, Infinite Legacy
- Date/time: Tuesday, 5 January 2027, 10:00 AM
- Venue: St. Antony's Church Parish Hall
- Programme and selected names/roles are transcribed from page 2.

Please verify the spellings, titles, programme order and venue details with the school before publishing. Some Malayalam names in the source scan are difficult to transliterate exactly; adjust them directly in `index.html`.

## Replace/add photos
Replace the supplied community images with approved photos if needed. Guest cards currently use initials instead of portraits. Add real portraits only with permission.

## Publish
Deploy the extracted folder as a static site using Netlify's manual deploy flow. No AI-platform branding is included in the site files.


## Separate Guest and Officials pages
The invitation now has two independent full-height sections:
- **Honoured Guests:** 5 cards
- **School Officials:** 7 cards

Each card has a dedicated portrait area, name and designation. Replace the matching files below with the approved photos:
- `guest-1.jpg` through `guest-5.jpg`
- `official-1.jpg` through `official-7.jpg`

Put all 12 images in `assets/images/`. Use JPG images with those exact names. If a photo is missing, the card displays a labelled photo placeholder. Edit names and designations directly in the matching card in `index.html`.

The names and designations are taken from the supplied PDF's invitation content and may need spelling verification with the school before public sharing.


## Adding photos (step by step)
1. Open the project folder in VS Code.
2. Open `assets` → `images`.
3. Copy your guest photos into this folder and rename them exactly:
   - `guest-1.jpg`
   - `guest-2.jpg`
   - `guest-3.jpg`
   - `guest-4.jpg`
   - `guest-5.jpg`
4. Copy the seven officials' photos into the same folder and rename them:
   - `official-1.jpg` through `official-7.jpg`
5. Save the files and refresh the browser. The photos appear in the matching cards.

Use JPG/JPEG images for the filenames above. If your original photo is PNG, either convert it to JPG or change that card's image filename in `index.html` to match the actual extension. Keep each photo's filename unique. Crop/rotate photos before adding if needed. Only use photos you have permission to publish.

## Page navigation buttons
Each main section now has Previous and Next Page buttons. They scroll smoothly to the next section (Programme → Guests → Officials → Event Details), and the final page has a Back to Cover button. The small sticky menu at the top of the page also links directly to each section.

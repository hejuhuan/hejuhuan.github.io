JUHUAN HE — WEBSITE

Files
-----
index.html              Home page
styles.css              Shared visual design and responsive layout
script.js               Shared navigation, footer, and portfolio rendering
data/works.js           ALL portfolio entries (edit this file to add works)
pages/about.html        About
pages/works.html        Selected Works (automatically populated from data/works.js)
pages/performance.html  Performance
pages/beyond-music.html Beyond Music
pages/connect.html      Connect

HOW TO ADD A NEW WORK (NO HTML REQUIRED)
----------------------------------------
1. Open data/works.js in your GitHub repository (or a text editor).
2. Find the list beginning with: window.PORTFOLIO_WORKS = [
3. Add a new object before the closing ];. Put a comma after the previous object.
4. Fill in title, year, category, description, type, and link.
5. Save/commit the file. GitHub Pages will update the Works page automatically.

Copy one of these templates:

YouTube video:
{
  title: "New Performance",
  year: "2027",
  category: "Performance",
  description: "A short description of the project.",
  type: "video",
  link: "https://youtu.be/VIDEO_ID"
},

Audio link (opens the hosted audio file):
{
  title: "New Composition",
  year: "2027",
  category: "Composition",
  description: "A short description of the composition.",
  type: "audio",
  link: "https://example.com/audio.mp3"
},

Google Drive / score / other file:
{
  title: "New Score",
  year: "2027",
  category: "Composition",
  description: "A short description of the score.",
  type: "file",
  link: "https://drive.google.com/file/d/FILE_ID/view"
}

Allowed type values: "video", "audio", and "file". For an unfinished work, use type: "soon" and link: "".

IMPORTANT: Keep commas between objects, but do not put a comma after the final object. Keep the outer square brackets.

HOW TO PUBLISH
--------------
Upload/replace the website files in the root of your GitHub Pages repository, preserving the folder structure. For future additions, you only need to edit data/works.js.

Before publishing, replace YOUR_EMAIL_HERE in pages/connect.html with your public email address.

Current portfolio links:
- Abyssus and Urbs Arborum: Google Drive
- Simple Step, Saima, and Song of the Sea: YouTube
- Autumn Thoughts: link to be added

Make sure Google Drive files are shared with “Anyone with the link” if visitors should be able to open them.


ADDING COVER IMAGES TO WORKS
1. Put the image file in the images folder (for example: images/abyssus.jpg).
2. Open data/works.js and find the matching work.
3. Set its cover field to the path relative to the Works page, for example:
   "cover": "../images/abyssus.jpg",
4. Save and upload both the image and the updated works.js to GitHub.
5. If you do not want a cover for a work, leave the field as an empty string: "cover": "".

Use JPG, PNG, or WebP images. A landscape 16:9 image is recommended. The image is displayed above the work title and description.


PERSONAL PHOTOS
The images folder now contains three personal photographs:
- images/stage-portrait.jpeg — homepage and performance page
- images/paris.jpeg — About page
- images/piano-performance.jpeg — Performance page

To replace one, upload a new image using the same filename, or update the corresponding image path in the HTML. Keep image files inside the images folder.

EXPANDABLE WORK DESCRIPTIONS
---------------------------
Each entry in data/works.js can now include three description fields:
- description: the short text visible on the work card.
- intro: the first expanded paragraph shown when a visitor opens a work card.
- fullDescription: the longer artist statement shown after clicking READ MORE.

Example:
{
  title: "A New Work",
  year: "2027",
  category: "Composition",
  description: "A short one-sentence introduction.",
  intro: "A slightly longer preview shown when the card is expanded.",
  fullDescription: "The full artist statement goes here. You can include\\nparagraph breaks using \\n.",
  type: "audio",
  cover: "../images/new-work.jpg",
  link: "YOUR_AUDIO_LINK"
}

Visitors click EXPLORE PROJECT to open the description, then READ MORE to reveal the full text. The long description is optional; if omitted, the READ MORE button will not appear.

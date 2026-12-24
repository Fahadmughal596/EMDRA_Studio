<p align="center">
  <img src="img/emdra-logo.png" alt="EMDRA Design Studio" width="320">
</p>

<h1 align="center">EMDRA Design Studio website</h1>

<p align="center">
  Architecture · Interior design · Construction · 2D design · Graphic design
</p>

<p align="center">
  <a href="https://emdra-studio.netlify.app">emdra-studio.netlify.app</a>
</p>

---

## Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Project structure](#project-structure)
4. [Running it on your computer](#running-it-on-your-computer)
5. [Deploying to Netlify](#deploying-to-netlify)
6. [Client requests: form, email and WhatsApp](#client-requests-form-email-and-whatsapp)
7. [Updating the content](#updating-the-content)
8. [Replacing photos](#replacing-photos)
9. [Quality checklist](#quality-checklist)
10. [Browser support](#browser-support)
11. [Ownership](#ownership)

---

## Overview

This is the official website of **EMDRA Design Studio**. It is a single, fast, static page with no build step, no framework and no database. Netlify hosts it.

The page opens on the EMDRA logo. When a visitor scrolls, the screen stays fixed and the camera walks through one home, room by room: kitchen, dining room, lobby, bedroom, living room and café. After the walk-through, the page presents the studio, its services, selected projects, the process, and a consultation form.

> **Mission**
> Our mission is to create innovative, functional, and aesthetically pleasing architectural and interior design solutions that transform spaces and improve people's lifestyles through creativity, quality, and client-focused services.

## Features

| Area | What it does |
| --- | --- |
| Scroll walk-through | Scrolling drives a full-screen, fixed stage through six rooms. The camera pushes through each doorway into the next room. |
| Camera effects | WebGL adds motion blur through doorways, a soft light bloom, a warm grade and film grain. Browsers without WebGL get the same walk-through without the effects. |
| Studio | The mission, revealed word by word, and four key figures. |
| Services | Architecture, interior design, construction, 2D design and graphic design, each with its own picture. |
| Projects | A horizontal gallery that works with touch, mouse, arrow buttons and the keyboard. |
| Process | Four steps from consultation to handover. |
| 2D plan and before/after | A floor plan that draws itself on scroll, and a draggable before/after photo. |
| Consultation form | A Netlify Form with spam protection that emails each request to the studio. |
| WhatsApp | A fixed WhatsApp button, plus a "Send on WhatsApp" button that turns the form into a ready-made message. |
| Mobile | Built for phones first: full-screen menu, touch-friendly controls, and layouts that stack cleanly. |

## Project structure

```
.
├── index.html      The whole site: markup, styles and scripts
├── 404.html        Page shown for an address that doesn't exist
├── netlify.toml    Netlify settings: publish folder, security headers, image caching
├── robots.txt      Tells search engines they may index the site
├── sitemap.xml     Lists the site's pages for search engines
├── README.md       This file
└── img/            Photos and logo files
    ├── emdra-logo.png   Full logo (gold on transparent)
    ├── emdra-mark.png   EM monogram, used in the header and as the browser icon
    ├── emdra-word.png   EMDRA wordmark, used in the header
    └── *.jpg            Room and project photos
```

## Running it on your computer

No installation is needed.

1. Download or clone this repository.
2. Open a terminal in the folder and start any simple web server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

Opening `index.html` directly from the file system also works, but the camera effects need a web server to load the photos.

## Deploying to Netlify

The site is set up for Netlify, with no build command.

| Setting | Value |
| --- | --- |
| Project name | `emdra-studio` |
| Address | https://emdra-studio.netlify.app |
| Branch to deploy | `main` |
| Build command | *(leave empty)* |
| Publish directory | `.` |

Once Netlify is linked to this repository, every commit to `main` goes live within a minute or two.

## Client requests: form, email and WhatsApp

The form in the contact section is a [Netlify Form](https://docs.netlify.com/manage/forms/setup/) called **`consultation`**. It collects name, phone or WhatsApp, email, project type, city and a short description.

**First-time setup in Netlify**

1. Open the project in Netlify, go to **Forms**, and make sure form detection is on.
2. Deploy the site once, so Netlify finds the form.
3. Go to **Forms → Form notifications → Add notification → Email notification**.
4. Choose the `consultation` form and enter the studio's email address: `emdradesignstudio@gmail.com`.
5. If Netlify sends a confirmation email to that address, open it and confirm.

**Good to know**

- Every request is also saved in Netlify under **Forms**, and can be downloaded as a CSV file.
- Spam is filtered automatically. If an expected request is missing, check the **Spam** list in Netlify.
- When a visitor gives an email address, replying to the notification email replies to them.
- Visitors can send the same details on WhatsApp instead. The number is set in `index.html` as `923216519133` (+92 321 6519133).

## Updating the content

All text lives in `index.html`. Search the file for the words below to find each place.

| What | Search for | Status |
| --- | --- | --- |
| Years of practice | `Years of practice` | To add |
| Projects completed | `Projects completed` | To add |
| Square feet designed | `Square feet designed` | To add |
| Cities | `Cities` | To add |
| Studio address | `Address to add` | To add |
| Opening hours | `Hours to add` | To add |
| Social media links | `Social links to add` | To add |
| Project names and photos | `class="pj"` | Samples in place |
| Client reviews | `A client's words` | Placeholder |
| WhatsApp and phone | `923216519133` | Done |
| Studio email | `emdradesignstudio@gmail.com` | Done |
| Mission | `Our mission is` | Done |

Please keep every figure and review true. Only add reviews that clients have agreed to share.

## Replacing photos

The room and project photos are sample images made for the design. Real project photos will make the site stronger.

1. Save the new photo as a JPEG, about 1600 pixels wide.
2. Put it in `img/`, for example `img/real-kitchen.jpg`.
3. In `index.html`, change the matching `img/….jpg` path to the new file, or give the new photo the same file name as the one it replaces.

Photos in the walk-through look best in landscape (16:9 or 3:2). Each room zooms towards a doorway. Its focus point is set in the `S` list in the script (`ox` and `oy`, in percent).

## Quality checklist

- **Accessibility:** real buttons and links, keyboard focus styles, alt text on every photo, and labels on every form field. Motion stops when the visitor's device asks for reduced motion.
- **Performance:** one HTML file, no framework, fonts from Google Fonts, and images cached for a year.
- **Security:** security headers are set in `netlify.toml`. The form uses a hidden honeypot field to stop bots.
- **Search:** page title, description, canonical address, `robots.txt` and `sitemap.xml` are in place.

## Browser support

Current versions of Chrome, Safari, Firefox and Edge, on Android, iPhone and desktop. Browsers without WebGL still get the full walk-through, without the camera effects.

## Ownership

© EMDRA Design Studio. All rights reserved. The EMDRA name and logo belong to EMDRA Design Studio.

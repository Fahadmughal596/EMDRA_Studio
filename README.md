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
7. [Admin panel](#admin-panel)
8. [Updating the content](#updating-the-content)
9. [Replacing photos](#replacing-photos)
10. [Quality checklist](#quality-checklist)
11. [Browser support](#browser-support)
12. [Ownership](#ownership)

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
| Admin panel | Change text, numbers, contact details and photos at `/admin`, with no code. Each save publishes on its own. |
| Mobile | Built for phones first: full-screen menu, touch-friendly controls, and layouts that stack cleanly. |

## Project structure

```
.
├── index.html      The whole site: markup, styles and scripts
├── content/        Text, numbers and photo choices, edited from the admin panel
│   ├── contact.json     Address, WhatsApp, phone, email, hours, social links, form project types
│   ├── rooms.json       Rooms in the scroll walk-through
│   ├── studio.json      Heading, mission and the four numbers
│   ├── services.json    Services list
│   ├── projects.json    Projects
│   ├── process.json     Process steps
│   └── showcase.json    Floor plan text, before and after photos, client review
├── admin/          Admin panel (Decap CMS, email sign-in)
│   ├── index.html       Opens the panel at /admin
│   ├── admin.css        EMDRA black and gold look for the panel
│   ├── identity-theme.js  Same look for the email sign-in box
│   └── config.yml       What the panel can edit, and where it saves
├── 404.html        Page shown for an address that doesn't exist
├── netlify.toml    Netlify settings: publish folder, security headers, image caching
├── robots.txt      Tells search engines what they may index (not /admin)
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

## Admin panel

The site has an admin panel at **https://emdra-studio.netlify.app/admin/**. It changes text, numbers, contact details and photos without touching code. Editors sign in with an **email and password**. They don't need a GitHub account.

It runs on [Decap CMS](https://decapcms.org), a free, open-source panel for static sites, with [Netlify Identity](https://docs.netlify.com/manage/security/secure-access-to-sites/identity/overview/) for sign-in and [Git Gateway](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/) for saving. There is no database: every save is a commit to this GitHub repository, and Netlify publishes the site again on its own, usually within a minute or two.

Netlify marks Git Gateway as deprecated: it keeps working and gets security fixes, but no new features. Netlify Identity remains a supported service.

### One-time setup

1. **Link the repository.** In Netlify, open the **emdra-studio** project → **Project configuration** → **Build & deploy** → **Continuous deployment** → **Link repository**. Choose GitHub and `Fahadmughal596/EMDRA_Studio`, branch `main`. Leave the build command empty and set the publish directory to `.`. From now on, every push and every admin save publishes the site.
2. **Turn on Identity.** In the project, open **Identity** (or **Project configuration → Identity**) and press **Enable Identity**.
3. **Invite only.** Under Identity settings → **Registration**, choose **Invite only**, so nobody can sign themselves up.
4. **Turn on Git Gateway.** Under Identity → **Services** → **Git Gateway**, press **Enable Git Gateway** and allow access to the repository.
5. **Invite editors.** Open the **Identity** tab, press **Invite users** and enter each editor's email.
6. The editor opens the invite email, sets a password, and lands in the admin panel. Next time, they sign in at `/admin/` with that email and password.

### Who can sign in

Only people you invite in Netlify Identity. Remove someone from the Identity tab to take away their access. A forgotten password can be reset from the sign-in box.

### Making a change

1. Open `/admin/`, sign in, then open **Website**.
2. Open a part, for example **Contact details** or **Projects**.
3. Change the text, or press a photo field to upload a new photo.
4. Press **Publish**. The live site shows the change once Netlify finishes publishing.

Each save starts a new Netlify deploy, which counts towards the team's Netlify usage. Group several changes into one save where you can.

### If you also edit the code on a computer

The admin panel commits straight to GitHub. Before you edit files on your computer, run `git pull`, so you start from the admin's latest changes.

## Updating the content

Change everything below in the admin panel. The same values are in the `content/*.json` files, if you prefer to edit them directly.

| What | Admin panel section | Status |
| --- | --- | --- |
| Years, projects, square feet, cities | Studio and mission → Numbers | To add |
| Studio address | Contact details | To add |
| Opening hours | Contact details | To add |
| Social media links | Contact details | To add |
| Project names and photos | Projects | Samples in place |
| Client review | Plan, before and after, review | Placeholder |
| Rooms in the walk-through | Home walk-through (rooms) | Samples in place |
| WhatsApp and phone | Contact details | Done |
| Studio email | Contact details | Done |
| Mission | Studio and mission | Done |

Please keep every figure and review true. Only add reviews that clients have agreed to share.

`index.html` still holds the same text, so the page reads correctly even if a content file can't load. The page title and the description that search engines show are in the `<head>` of `index.html`.

## Replacing photos

The room and project photos are sample images made for the design. Real project photos will make the site stronger.

1. In the admin panel, open the section, press the photo field and upload the new photo. It is saved in `img/`.
2. Use JPEG, about 2000 pixels wide for the walk-through and about 1600 pixels for everything else. Keep each file under about 500 KB so the site stays fast.
3. Give each upload a new file name, for example `kitchen-2027.jpg`. Photos are cached for a day, so a new name shows at once.

Walk-through photos look best in landscape (16:9 or 3:2). Each room zooms towards a doorway before the next room. Set that point with **Doorway from the left** and **Doorway from the top**, in percent.

## Quality checklist

- **Accessibility:** real buttons and links, keyboard focus styles, alt text on every photo, and labels on every form field. Motion stops when the visitor's device asks for reduced motion.
- **Performance:** one HTML file, no framework, fonts from Google Fonts, and images cached for a day.
- **Security:** security headers are set in `netlify.toml`. The form uses a hidden honeypot field to stop bots.
- **Search:** page title, description, canonical address, `robots.txt` and `sitemap.xml` are in place.

## Browser support

Current versions of Chrome, Safari, Firefox and Edge, on Android, iPhone and desktop. Browsers without WebGL still get the full walk-through, without the camera effects.

## Ownership

© EMDRA Design Studio. All rights reserved. The EMDRA name and logo belong to EMDRA Design Studio.

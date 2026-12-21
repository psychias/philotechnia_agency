# Philotechnia website

Static website for Philotechnia (φιλοτεχνία), a web design studio for hotels in Greece.
Plain HTML, CSS and JavaScript. No build step, no frameworks, no external requests.

## What is in this folder

| Path | What it is |
| --- | --- |
| `index.html` | Home page: introduction, design concepts, approach, about, enquiry form |
| `work/*.html` | One page per design concept (The Grand, Vista Suites, Walia Suites, Lillian Pratt) |
| `contact.html` | Contact details and enquiry form |
| `legal.html`, `privacy.html` | Legal notice and privacy policy (contain fields you must complete) |
| `404.html` | "Page not found" page, used automatically by GitHub Pages |
| `assets/css/site.css` | All styles. Colours and fonts are set once at the top under "Tokens" |
| `assets/js/site.js` | Menu, step slider, "keep exploring" button, image viewer, enquiry form |
| `assets/img/work/` | Concept previews in three sizes (720, 1366 and 2048 pixels wide, WebP) |
| `assets/fonts/` | Inter and Cardo web fonts with their licences |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `philotechnia`).
2. Upload **the contents of this folder** to the repository root, so that `index.html` sits at the top level. Include the hidden `.nojekyll` file.
3. In the repository, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/philotechnia/`.

All links in the site are relative, so it works at that address, at `YOUR-USERNAME.github.io`, and on a custom domain without changes. For a custom domain, enter it under **Settings → Pages → Custom domain**.

## Placeholders to replace

Search the whole folder for each of these and replace it everywhere.

| Search for | What it is | Appears in |
| --- | --- | --- |
| `philotechnia.info@gmail.com` | Email address (shown, used in links and as the enquiry form recipient) | every page |
| `https://calendly.com/philotechnia-info/30min` | Calendly booking calendar, embedded on `contact.html` (section `#book`); the home page links to it | `contact.html` |
| `https://www.instagram.com/` | Instagram link. Currently opens the Instagram home page | footer of every page |
| `https://www.linkedin.com/` | LinkedIn link | footer of every page |
| `https://www.facebook.com/` | Facebook link | footer of every page |
| `class="todo"` | Yellow "to be added" fields: legal form, representative, address, VAT number, tax office, G.E.MI. number, policy date | `legal.html`, `privacy.html` |

Once you know the final web address, you can also add these two lines inside `<head>` on each page for better link previews and search results:

```html
<link rel="canonical" href="https://YOUR-DOMAIN/PAGE.html">
<meta property="og:url" content="https://YOUR-DOMAIN/PAGE.html">
```

and change the `og:image` line to the full address of `assets/img/og-image.jpg`.

## Texts to review

These were written for you and describe your business, so please check that they are true for you:

- Top bar: "Now booking hotel website projects for the 2027 season"
- Contact page: "A first conversation is free and comes with no obligation."
- The four steps in the "From first call to first booking" slider
- "About Philotechnia": "a small web design studio that works only with hospitality in Greece"

## Enquiry form

GitHub Pages cannot process forms. The form therefore opens the visitor's own email app with the message filled in, addressed to the email in the form's `action` attribute (`mailto:philotechnia.info@gmail.com`). Nothing is stored on the website.

To receive enquiries through a form service instead (Formspree, Basin, Getform and similar):

1. Create a form with the service and copy the address it gives you.
2. In `index.html` and `contact.html`, change `action="mailto:philotechnia.info@gmail.com"` to that address and delete `enctype="text/plain"`.
3. Update the sentence under the button and the "enquiry form" section of `privacy.html`, because data will then be sent to that service.

The script notices that the action is no longer `mailto:` and lets the form submit normally.

## Colours, texture and illustrations

- Pages are white. The top bar, the moving strip and the footer are Cycladic blue (`#2B6094`) with a canvas grain. All colours are set once at the top of `assets/css/site.css` under "Tokens": `--sea` is the blue used for the logo, links, arrows and the blue bands, `--marble` the light panel colour.
- The grain is a small noise pattern written into the stylesheet as `--grain`. To make it softer, lower `opacity='.95'` inside it; to remove it from a band, delete `var(--grain)` from that band's `background` line.
- The four pictures in the "From first call to first booking" slider are original drawings in a flat, hard-edged style (blue ground, cream and black forms), written into `index.html` as SVG. They are new compositions made for this site, not reproductions of any painting.

## Closing block (enquiry form, footer and artwork)

Every page ends with one blue block: the enquiry form (home and contact pages only), then the footer, with the supplied background artwork (`moralis-section.html`) along its base. Its colours are six variables at the top of section 13 in `assets/css/site.css` (`--ground`, `--horizon`, `--light`, `--dark`, `--text`, `--button`). For the light version, add `forms-section--light` to the `<div class="closing forms-section">` tag on each page.

## Design concepts

The previews come from the four design files supplied for this site. They are presented as **design concepts**, not as client work: the hotel names, texts and photographs inside them are placeholders.

- The first page of "The Grand" file (the one titled "Poutsi") was left out. Its title did not match the rest of the design, and the word is vulgar in Greek.
- A duplicated "Promos and Offers" page in the same file was left out.
- "Lillian Pratt" is an interior designer's portfolio, not a hotel. It is shown last, behind the "Keep exploring" button.

To add a concept:

1. Export its pages as images 1366 pixels wide or larger (2732 if possible) and save them as WebP in `assets/img/work/your-slug/`, named `01-720.webp`, `01-1366.webp`, `01-2048.webp`, `02-…` and so on.
2. Copy one of the files in `work/`, rename it, and change the texts and image paths.
3. Copy one `<article class="concept">` block in `index.html` and point it at the new page. Add `data-extra` to the tag if it should start hidden behind "Keep exploring".
4. Add the new page to the "Design concepts" list in the footer of each page.

Before publishing designs made from templates or stock photographs, check that their licence allows this use.

## Images

The supplied designs were 1366 × 768 PNG files with no watermarks. They were converted to WebP (about 4 MB in total for all three sizes, down from 17 MB). The 2048-pixel version is an enlarged and sharpened copy for big and high-density screens. It looks crisper than letting the browser enlarge the original, but it cannot add detail that was not there. For the sharpest result, re-export the designs at twice the size and replace the files.

## Fonts

Inter (The Inter Project Authors) and Cardo (David J. Perry) are both published under the SIL Open Font License 1.1. The licence texts are in `assets/fonts/`. The font files are subsets containing Latin and Greek, including the Greek for "φιλοτεχνία".

## Browser support and accessibility

Built with widely supported features and tested in Chrome at phone, tablet and desktop widths; please also look it over in Safari and Firefox before launch. The pages remain readable and every link works with JavaScript turned off. Animations are switched off for visitors who ask their device to reduce motion. Text colours were checked against WCAG AA contrast.

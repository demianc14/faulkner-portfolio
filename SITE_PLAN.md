# SITE_PLAN: "Faulkner Revisited"

Final multimedia project, LIT 3093E "Faulkner in His Stories", Universidad San Francisco de Quito (USFQ).
Author: Demian Cruz. Professor: Enrique Wong. December 2026.

## Decisions confirmed
- Repository: `DemianC14/faulkner-portfolio` (public). Site URL: `https://demianc14.github.io/faulkner-portfolio/`
- Visual direction: **Southern Gothic editorial** (dark parchment, serif type, sepia and brass).
- Professor shown as "Enrique Wong".
- Contact info: none (no email, no social links).
- Video: YouTube, `https://youtu.be/VVuKLy9INeE` (embed id `VVuKLy9INeE`).

## Technical rules
- Plain static HTML + CSS. Vanilla JS only for the image lightbox (optional; the site works without it).
- No frameworks, no build step, no trackers, no analytics, no external fonts or CDNs.
- All links are relative, so it works by opening `index.html` and from the root of `main` on GitHub Pages.
- YouTube embed uses `youtube-nocookie.com` and has a plain "Watch on YouTube" fallback link.
- Essay text is published word for word from `content/essays/*.md`. No rewriting.

## Page structure
| Page | File | Content |
|---|---|---|
| Home | `index.html` | Hero (image 01 with dark overlay), title "Faulkner Revisited", 2-3 sentence intro (to be approved), embedded reflective video, three cards linking to Gallery, Essays and About |
| Gallery | `gallery.html` | Six images in story order. Each: image, story name, caption, "Image generated with AI". Captions and alt text exactly from `content/image-captions.md` |
| Mid-term essay | `midterm-essay.html` | MLA header, title, paragraphs, Works Cited, download link (.docx), inline image 02 |
| Final essay | `final-essay.html` | MLA header, title, paragraphs, Works Cited, download link (.docx), inline images 04, 05, 06 |
| About | `about.html` | What each part is (video, images, two essays), note that all images were made with generative AI, course and university credit |

Shared header navigation: Home, Gallery, Mid-term essay, Final essay, About. Shared footer: "Demian Cruz · LIT 3093E · Universidad San Francisco de Quito · December 2026".

## Typography and color tokens
Type (system stacks only, no downloads):
- Display and body: `Georgia, "Iowan Old Style", "Palatino Linotype", serif`
- UI (nav, captions, credits): `"Gill Sans", "Trebuchet MS", system-ui, sans-serif`, small caps / letter-spaced
- Essay body: 1.15rem, line-height 1.75, max width 68ch, MLA-style first-line indent

CSS variables:
```
--bg:        #17120d   /* dark parchment */
--surface:   #221a13   /* cards, header */
--border:    #3a2d20
--text:      #eadfc8   /* aged paper */
--muted:     #b5a688
--accent:    #c19a4b   /* brass */
--accent-2:  #8c4a2b   /* rust, hover/underline */
--link:      #d9b565
--focus:     #f2d48a
```
Contrast: text on bg and link on bg both above WCAG AA. Visible focus outlines, skip link, `prefers-reduced-motion` respected.

## How images are used
- **Hero (Home):** `01-a-rose-for-emily-house.jpg`, full width, darkened gradient overlay behind the title.
- **Gallery:** all six, one per card, 16:9 crop for 01-04 and 06, 05 shown at its native 5:4 ratio. Caption, story name and AI credit under each. Click opens a simple lightbox (JS), with plain link to the full file as fallback.
- **Inside the essays:** mid-term gets 02 (bridal room) as a header figure; final gets 04, 05, 06 as figures placed between the discussion of each story. Same caption + credit under each. `03-was.jpg` appears in the Gallery and Home only.
- All images have `alt` text from the captions file, `loading="lazy"`, explicit width/height to avoid layout shift. The three PNGs (~2.6 MB each) will be kept as is unless they slow the page noticeably.

## Files to create
```
index.html
gallery.html
midterm-essay.html
final-essay.html
about.html
css/style.css
js/lightbox.js
assets/images/            (existing, 6 files)
assets/docs/Midterm Essay Revised - Demian Cruz.docx   (copied from content/essays)
assets/docs/Final Essay Revised - Demian Cruz.docx     (copied from content/essays)
.nojekyll
README.md
```

## Committed vs never committed
- Committed: `content/` (essays, captions, brief), `assets/images/`, `SITE_PLAN.md`, `.gitignore`, and later the site files.
- Not committed: `private/` (graded documents, assignment sheet), `*.pdf`, `*_graded.docx`, `video/` and any `*.mp4`/`*.mov` (already in `.gitignore`), `.DS_Store`.
- Left out on purpose: `prompts/` (working instructions, not site content) and `content/video-script.md` (draft with `[bracket]` placeholders).

## Publishing
GitHub Pages from branch `main`, folder `/ (root)`. After the build session: enable Pages, check the live URL, then put that link in the Word document for D2L.

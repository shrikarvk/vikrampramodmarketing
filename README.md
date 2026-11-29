# Pramod Marketing, Interior Designers

Website for **Pramod Marketing** (proprietor Vikram Jahagirdar), interior design and execution
in Dharwad and Hubballi. Near Saibaba Temple, Kelageri, Dharwad 580007 · +91 96202 24616.

A single-page static site: plain HTML, CSS and a little JavaScript. No build step and no
dependencies, so GitHub Pages serves it exactly as it is.

## Publish on GitHub Pages

1. Merge the changes into `main`.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at <https://shrikarvk.github.io/vikrampramodmarketing/>.

To preview locally, run `python3 -m http.server` in this folder and open <http://localhost:8000/>.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, interiors, why us, process, products, about, service area, FAQ, contact |
| `assets/css/style.css` | All styles. Colours and fonts are variables at the top (`:root`) |
| `assets/js/main.js` | Menu, drawing/finished slider, WhatsApp links, enquiry form, scroll effects |
| `assets/img/` | Logo (`logo.svg`, `emblem.svg`), share preview (`og-image.jpg`), app icons |
| `assets/fonts/` | Fraunces and Poppins, self-hosted (SIL Open Font License, see the `OFL-*.txt` files) |
| `404.html` | "Page not found" page |
| `favicon.*`, `apple-touch-icon.png`, `site.webmanifest` | Browser and phone icons |
| `robots.txt`, `sitemap.xml` | For search engines |

## Common edits

- **Phone / WhatsApp number:** search all files for `9620224616` and replace it everywhere
  (`index.html`, `404.html` and the `WA_NUMBER` line at the top of `assets/js/main.js`).
- **WhatsApp messages:** every WhatsApp button has a `data-wa="..."` attribute holding the
  message that is pre-filled in the chat. Edit that text in plain words; the script encodes it.
- **Address or map link:** search `index.html` for `Kelageri`. The *Get directions* buttons
  search Google Maps for the Saibaba Temple in Kelageri. When you have the exact Google Maps
  link for the shop, replace the `https://www.google.com/maps/search/...` links with it.
- **Services and products:** each card in `index.html` is an `<article class="service">` or
  `<article class="product">`. Copy, edit or delete a whole block. The enquiry form's
  *I'm interested in* list is the `<select id="f-need">` near the bottom.
- **FAQ:** each question is a `<details name="faq">` block.
- **Colours:** change the variables at the top of `assets/css/style.css`
  (`--blue` and `--green` come from the logo).

## Adding real photos later

The illustrations are original drawings made for this site, so nothing on the page is a stock
photo pretending to be Pramod Marketing's work. Once there are photos of finished projects,
add a "Recent work" section after the interiors section, save the images in `assets/img/work/`
(about 1600px on the long side, JPEG quality ~80, plus a ~700px version for phones), and give
every image a descriptive `alt`, for example *"L-shaped modular kitchen with blue shutters, Saptapur"*.

## If the site moves to its own domain

Update these so links and share previews keep working:

- `index.html`: the `canonical`, `og:url` and `og:image` addresses and the URLs in the JSON-LD block.
- `404.html`: change `<base href="/vikrampramodmarketing/">` to `<base href="/">`.
- `robots.txt` and `sitemap.xml`: the site address.

## Credits

Fonts: [Fraunces](https://github.com/undercasetype/Fraunces) and
[Poppins](https://github.com/itfoundry/Poppins), both under the SIL Open Font License 1.1, subset to
Latin. The illustrations and the vector tracing of the logo were made for this site; a few
interface icons are based on [Feather Icons](https://feathericons.com) (MIT License). The WhatsApp
logo is a trademark of WhatsApp LLC and only labels the WhatsApp contact buttons.

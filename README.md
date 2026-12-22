rb1 — Creative Portfolio
A responsive, single-page portfolio for rb1, an independent graphic design practice.

Preview locally
Serve the repository root with a static server such as `python3 -m http.server 3000` and visit `http://localhost:3000/`. No build step is required.

Built with
HTML, CSS and vanilla JavaScript
Responsive layouts and accessible navigation
Work-category filters
Scroll reveal and subtle hover interactions
Reduced-motion support

### Updating artwork

Keep the full-resolution JPEG for the project dialog. For each entry in `PROJ` in `site.js`, `w` and `h` set the frame proportions. Set `sourceWidth` to the original width in pixels if it differs from `w`.

For the grid and category covers, create a 512-pixel-wide WebP in `previews/` with the same base name, replacing spaces with hyphens. For example, with ImageMagick run

```sh
magick "music cover 1.jpeg" -resize 512x -quality 88 -define webp:method=6 previews/music-cover-1.webp
```

The local Bricolage Grotesque and DM Mono files come from Google Fonts. Their licenses are in `fonts/`. Change the versioned filenames and preload URLs when replacing a font because those files are cached for a year.

Contact
Email: abdelmonimerabaa99@gmail.com
Instagram: https://www.instagram.com/rb1.creative/
Behance: https://www.behance.net/080264b1
WhatsApp: https://wa.me/212621400691

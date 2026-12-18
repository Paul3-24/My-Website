# John Paul Gamo – Personal Portfolio

A simple, responsive personal portfolio website built with HTML5, CSS3 and a little JavaScript.

## Folder structure

```
portfolio/
├── index.html        Main page (all sections)
├── css/
│   └── style.css     All styling (colors, layout, responsive rules)
├── js/
│   └── script.js     Mobile menu, active links, scroll animations
└── images/
    └── profile.svg   Placeholder profile picture
```

## How to open

Double-click `index.html` to open it in your browser. An internet connection is needed for the Poppins font and Font Awesome icons.

## How to personalize

1. **Profile picture** – put your photo in `images/` (e.g. `images/profile.jpg`), then change
   `src="images/profile.svg"` in `index.html` to `src="images/profile.jpg"`. A square photo works best.
2. **Education** – replace the `20XX` years and the school names in the Educational Background section.
3. **Contact** – replace `johnpaul.gamo@example.com`, `your-profile` and `your-username` with your real links.
4. **Colors** – edit the variables at the top of `css/style.css` (`--navy`, `--soft-blue`, etc.).

## HTML concepts used

- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `figure`, `address`, `footer`
- Headings (`h1`–`h3`), paragraphs, links (`mailto:` and external), images with `alt` text
- Unordered lists (`ul`) and an ordered list (`ol`) for the education timeline

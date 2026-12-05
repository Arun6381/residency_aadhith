# Aadhith Residency website (Next.js)

Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # preview at http://localhost:3000
    npm run build    # creates the static site in /out

## Changing content
- Rooms, prices, booking links, phone: `data/site.js`
- Room photos: copy into `public/rooms/premium-room/`, `little-family-room/` or `vast-family-room/` (JPG, PNG or WebP). Name them 1.jpg, 2.jpg ... to set the order, then rebuild
- Themes (Light, Dark, Ocean, Nature): `components/ThemePicker.js` and the top of `app/globals.css`. The first colour set is the default
- Animations: `components/Motion.js` (scroll effects), `components/Marquee.js` (moving strip) and "Animations" in `app/globals.css`
- Photo slide speed: `SECONDS` in `components/Gallery.js`
- Page text: `app/`
- Home banner photo: save it as `public/hero.jpg`
- Fonts (Cormorant Garamond and Mulish): `app/layout.js` and `app/globals.css`
- Contact page: `app/contact/page.js`, map in `components/LocationMap.js`

## Going live
Upload the `out` folder to your web host, or import the project into Vercel or Netlify.

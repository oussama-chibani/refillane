# REFILLANE

A gaming top-up storefront: browse 14 games, pick a package, enter a player ID, and check out. Built with HTML5, CSS3 and Tailwind CSS v4.

## Run it

Open `pages/index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/pages/
```

## Structure

```
refillane/
  pages/
    index.html     store home
    games.html     catalog of 14 games
    top-up.html    Valorant top-up
    cart.html      shopping cart
    checkout.html  checkout
  css/
    input.css      Tailwind v4 source (tokens + components)
    style.css      compiled stylesheet
  images/          game key art (see IMAGE_SOURCES.md)
  README.md
  IMAGE_SOURCES.md
```

## Styles

`css/input.css` is the readable Tailwind CSS v4 source. `css/style.css` is the compiled stylesheet the pages link to. To rebuild after editing:

```bash
npm install tailwindcss@4 @tailwindcss/cli@4
npx @tailwindcss/cli@4 -i css/input.css -o css/style.css
```

Fonts (Russo One, Chakra Petch) load from Google Fonts, with system fallbacks when offline.

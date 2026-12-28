# Acelynn Qiao, personal site

Live at [aceyq.github.io](https://aceyq.github.io). Vanilla HTML, CSS and JavaScript. No frameworks or build tools.

## Change your interests, facts and playlist

Open `assets/data.js`. Edit the words between the quotes and save. Lines with empty text (`""`) stay hidden until you fill them in.

## Add photos

1. Remove the location data from the photo.
2. Put it in `assets/img`.
3. Add a line to `photos` in `assets/data.js`. The first one goes on the About page.

## Where things are

| File | What it is |
| --- | --- |
| `index.html` | Home, with the trading card |
| `about.html`, `experience.html`, `projects.html`, `interests.html`, `contact.html` | One file per page |
| `repeat-signal.html`, `sound-lab.html`, `bike-share.html` | One case study per page, linked from Projects |
| `assets/data.js` | Everything you'll update often |
| `assets/style.css` | Colors for day and night are at the top |
| `assets/art.js` | Pixel icons and Toffee |
| `assets/scene.js` | Sky, trees, petals, sparkles |
| `assets/site.js` | Page changes, card tilt and flip, baking album, music player |
| `assets/toffee.js` | Toffee: his menu, guiding and games |
| `Acelynn_Qiao_Resume.pdf` | Your resume. Every Resume button opens this file in a new tab. To update it, replace the file and keep the same name |

To preview: open `index.html` in a browser.

## Baking photos

1. Make the photo web-sized (about 1600 px wide) and remove its location data. On a Mac: Preview, Tools, Show Inspector, the (i) tab, GPS, Remove Location Info.
2. Put it in `assets/img/baking`.
3. In `assets/data.js`, find `baking` and copy the example line into `photos`.

To share the bakery on its own, use `https://aceyq.github.io/interests.html#bakery`.

Until there is at least one photo, the section shows small drawings instead of the album. Toffee's Pick of the Day chooses from this list by date.

## Everything else

To add a case study, copy `bike-share.html`, change the words, and link it from `projects.html`.

Toffee can be hidden with the button in the footer. The choice is remembered. He only appears on Home and Interests. His code is in `assets/toffee.js` and his words are in `assets/data.js`.

Numbers in the case studies come from the project repositories, checked December 26, 2026. If a project changes, update its page.

Fonts (Plus Jakarta Sans, Cherry Bomb One, Gaegu, DotGothic16) are under the SIL Open Font License.

## Toffee

| File | What it holds |
|---|---|
| `assets/data.js` | Everything he says, his answers about Ace, friendship levels, outfits, the tour stops and the card's text |
| `assets/toffee.js` | How he moves, his menu and his games |
| `assets/pup.js` | How he and his outfits are drawn. Turning around flips only this drawing |
| `assets/keepsake.js` | The golden envelope and the friendship card |

- Friendship progress, tricks and outfits are saved in the visitor's own browser (`ace-friend` and `ace-pets` in localStorage). Nothing is sent anywhere.
- To see the last reward again while testing, open the browser console on the home page and run `localStorage.removeItem("ace-friend")` to start over.
- The first time someone tries something is worth 10 points. The points for each level are under `levels` in `data.js`.

## Keeping facts in step

Repeat Signal is described in `repeat-signal.html`, `projects.html`, `index.html`, `about.html`, `experience.html` (skills) and in Toffee's answers in `data.js`. When the project changes, update all of them. The current text matches commit `38db422` of the project, from December 27, 2026.

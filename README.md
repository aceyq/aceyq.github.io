# Acelynn Qiao, personal site

Live at [aceyq.github.io](https://aceyq.github.io). Vanilla HTML, CSS and JavaScript. No frameworks or build tools.

## Change your interests, facts and playlist

Open `assets/data.js`. Edit the words between the quotes and save. Lines with empty text (`""`) stay hidden until you fill them in.

## Add photos

1. Remove the location data from the photo.
2. Put it in `assets/img`.
3. Add a line to `photos` in `assets/data.js`. The first one goes on the About page. The rest become a photo wall on Interests.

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
| `assets/site.js` | Page changes, card tilt and flip, Toffee, music player |
| `Acelynn_Qiao_Resume.pdf` | Your resume. Every Resume button opens this file in a new tab. To update it, replace the file and keep the same name |

To preview: open `index.html` in a browser. To add a case study, copy `bike-share.html`, change the words, and link it from `projects.html`.

Toffee can be hidden with the button in the footer. The choice is remembered. He only appears on Home and Interests.

Numbers in the case studies come from the project repositories, checked December 26, 2026. If a project changes, update its page.

Fonts (Plus Jakarta Sans, Cherry Bomb One, DotGothic16) are under the SIL Open Font License.

# New Berlin Troop 53 website

Public site for Troop 53, built with [Hugo](https://gohugo.io/). It is plain HTML, CSS and a little
JavaScript. There is nothing to run on the server and no `node_modules`.

## See the site on your computer

1. Install Hugo (extended edition). On Windows: `winget install Hugo.Hugo.Extended`
2. In this folder run `hugo server`
3. Open http://localhost:1313/t53/

`hugo --minify` builds the finished site into the `public` folder.

## Everyday edits

| To change | Edit this file | What to do |
|---|---|---|
| Add an Eagle Scout | `data/eagles.yaml` | Add a line at the end with the next `num`. Copy the line above and change it. |
| Update leaders | `data/leaders.yaml` | Add, remove or change a `name` and `position`. |
| Add a form or link | `data/resources.yaml` | Copy an existing entry. For a file, put it in `static/downloads/` and use `url: "downloads/File%20Name.pdf"`. |
| Add photos | `data/gallery.yaml` | Put the picture in `assets/images/gallery/<folder>/`, then add a line with `file` and `caption`. Add `featured: true` to show it on the home page. Big photos are fine, the site makes web-sized copies. |
| Home page photo | `hugo.toml` | Change `heroImage` and `heroAlt`. |
| Meeting day, time, place, email | `hugo.toml` | Everything under `[params]`. |
| Join, About, Contact text | `content/*.md` | Plain text with Markdown. |
| Upcoming events | Google Calendar | The home page reads the troop calendar. No site change needed. |

## Publishing

Pushing to the `main` branch runs `.github/workflows/deploy.yml`, which builds the site and uploads it by FTP.
Setup steps and the four secrets it needs are written at the top of that file.

Before the first run, remove the old Gatsby files from the server folder (or move them aside).
The deploy only manages files it uploaded itself, so old files would otherwise stay behind.
Keep `downloads/` if other pages link to those files.

## Look and feel

Colors come from the troop neckerchief (red and navy) and campaign hat (khaki). They are variables at the top of
`assets/css/main.css`. Fonts (Bitter and Source Sans 3) are stored in `static/fonts`, so visitors make no requests to other sites.
The site follows each visitor's light or dark setting and prints cleanly.

## Notes

- The calendar list uses a Google Calendar API key. In Google Cloud Console, restrict that key to the Calendar API and to
  the website address so nobody else can use it.
- `baseURL` in `hugo.toml` is `http://`. Change it to `https://` if the server supports HTTPS.

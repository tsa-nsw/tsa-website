# Thai Students Association of NSW website

Static site for thaistudentsnsw.au. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Pages

| File | Page |
|------|------|
| `index.html` | Home (logo, social links, upcoming events) |
| `about-us.html` | About Us |
| `committee.html` | Committee (and the election banner) |
| `membership.html` | Membership |
| `partnershipsponsorship.html` | Partnership & Sponsorship |
| `contact-us.html` | Contact Us |

The file names match the old site's URLs, so links like `thaistudentsnsw.au/about-us` keep working on GitHub Pages.

## Other files

| File | Purpose |
|------|---------|
| `data.js` | **All editable content**: links, events, committee, societies, sponsors, sponsorship tiers |
| `script.js` | Puts the content from `data.js` into the pages, runs the mobile menu |
| `styles.css` | All styling |
| `images/` | Logo, favicons, university crests, sponsor logos, consulate seal |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Updating content

Most updates only need `data.js`:

- **Events**: add an entry to `EVENTS`. Past events are hidden automatically. When there are no upcoming events, the "Our Events" section is hidden.
- **New committee**: update `COMMITTEE_YEAR`, `EXECUTIVES`, `WORKING_GROUP` and `UNI_REPS`.
- **Election banner**: set `ELECTION.show` to `false` when voting closes.
- **Sponsors**: put the logo in `images/` and add it to `SPONSORS`.
- **Society emails, sponsorship prices**: `SOCIETIES`, `EVENT_TIERS`, `ANNUAL_TIERS`.

Longer page text (About Us paragraphs, membership steps and so on) is in the page's own HTML file.

Use relative paths for images (`images/logo.png`, not `/images/logo.png`). Keep images under about 300 KB.

The header and footer are repeated in every HTML file. If you change the menu, change it in all six files.

## Run locally

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repo (ideally owned by a TSA NSW organisation account, not a personal one).
2. In the repo, go to **Settings > Pages**. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://<account>.github.io/<repo>/`. Check it there first.
4. In **Settings > Pages > Custom domain**, enter `thaistudentsnsw.au` and save. GitHub creates the `CNAME` file itself; do not add one by hand.
5. In GoDaddy DNS for the domain:
   - Point `@` at GitHub Pages with A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Add a CNAME record for `www` pointing to `<account>.github.io`.
   - Remove old A/CNAME records or forwarding for `@` and `www`. Do not touch MX records if the domain is used for email.
6. Once DNS has updated (minutes to a few hours), tick **Enforce HTTPS** in Settings > Pages.

## Rules for this repo

- The repo is public. Never commit passwords, API keys or members' personal data.
- `references/` (screenshots of the old Canva site) is git-ignored and must not be committed.

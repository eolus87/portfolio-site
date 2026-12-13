# Portfolio site

Source of my portfolio, built with [Astro](https://astro.build). Published at
https://eolus87.github.io/portfolio-site/

## Run it

You need Node.js 22 or newer.

```sh
npm install        # once: downloads dependencies into node_modules/
npm run dev        # live preview at http://localhost:4321/portfolio-site/
npm run build      # produces the finished site in dist/ (this is what gets published)
```

## What is where

```text
src/
  content/projects/  one Markdown file per project (the case studies)
  pages/             one file per page of the site:
    index.astro        home
    about.astro        about, experience, education, publications
    projects/index.astro  the "all projects" list, grouped by area
    projects/[id].astro   template that turns each file in content/projects into a page
  layouts/Base.astro the header, footer and <head> shared by every page
  components/        small reusable pieces (status label, project list)
  styles/global.css  all the styling; colours and fonts are the variables at the top
  assets/            images used inside case studies
  content.config.ts  the list of fields every project file must have
  utils.ts           url() helper: always use it for internal links
public/              files copied as they are (portrait photo)
astro.config.mjs     the site address (site + base)
.github/workflows/   deploys to GitHub Pages on every push to main
```

## Common jobs

**Add a project or case study.** Copy an existing file in `src/content/projects/`, rename it
(the file name becomes the address), and change the fields between the `---` lines:

| Field | Meaning |
| --- | --- |
| `title`, `summary` | Heading and the one or two sentences shown on cards |
| `status` | `shipped`, `in-progress`, `in-design` or `planned` |
| `group` | `Data to agents`, `Local infrastructure`, `Research and agents` or `Software` |
| `featured` | `true` shows it as a big card on the home page |
| `order` | Lower numbers come first |
| `repo`, `demo` | Optional links |
| `page` | `false` = a card only, no page of its own |

Everything below the second `---` is the page text, written in Markdown.
If a field is missing or wrong, `npm run build` stops and says which one.

**Add an image to a case study.** Put it in `src/assets/<project>/` and reference it with a relative path:
`![what it shows](../../assets/<project>/picture.png)`. Only use synthetic or already-public images.

**Add a paper or a job.** Edit the lists at the top of `src/pages/about.astro`; each entry is one line.

**Change colours or fonts.** Edit the variables at the top of `src/styles/global.css`.

**Change the menu.** Edit the `nav` list in `src/layouts/Base.astro`.

**Link to another page.** Use `url("/about/")` in `.astro` files. In Markdown, use relative links such as `../hpanel/`.

## Style notes

- Plain HTML and CSS. No framework, no Tailwind.
- Two-space indentation. Comments explain *why*, not *what*.
- Never put credentials, real health data or private addresses in this repository.
  Private notes are kept outside this repository.

## Moving to a custom domain later

In `astro.config.mjs` set `site` to the new domain and delete the `base` line. In the repository's
Pages settings add the domain. Nothing else changes.

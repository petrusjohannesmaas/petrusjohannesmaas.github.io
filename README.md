# Petrus J. Maas portfolio

The source of <https://petrusjohannesmaas.github.io>, my portfolio. It lists my web, desktop, mobile and command-line projects with screenshots and links, and holds my technical documentation with search and tag filters. It is a static [Astro](https://astro.build) site.

## Structure

| Path | Contents |
| --- | --- |
| `src/pages/` | One file per page. `documentation/` has the article list and the article template. |
| `src/data/layout.ts` | Navigation and project entries: descriptions, links, tech and screenshots. |
| `src/content/documentation/` | Documentation articles in Markdown. |
| `src/content.config.ts` | The frontmatter schema for those articles. |
| `src/components/` | Header, sidebar, section page, cards and buttons. |
| `src/scripts/`, `src/styles/` | Browser scripts and CSS. |
| `public/assets/` | Icons, images and the WebP screenshots. |
| `LAYOUT.md` | The navigation outline that `layout.ts` follows. |

Each article needs `title`, `description`, `date` and `tags` in its frontmatter. `slug` sets the URL and falls back to the file name.

## Development

You need Node 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:8113
npm run build      # writes dist/
npm run preview    # serves the built site
```

On `runner`, `npm run dev:https` serves the dev server on the tailnet.

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The workflow can also be started by hand from the Actions tab. The repository's Pages source must be set to "GitHub Actions".

## Licence

MIT, see [LICENSE](LICENSE). The site started from the [Codefolio](https://github.com/danielunited/codefolio) template by Daniel Alter.

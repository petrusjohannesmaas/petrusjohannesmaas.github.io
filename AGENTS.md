## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Checking your work

Screenshot pages with Playwright (Chromium) and look at the result before
reporting a UI change as done:

```
npm run shot -- /                    # -> screenshots/home.png
npm run shot -- /examples/gym        # -> screenshots/examples-gym.png
npm run shot -- / /examples/gym      # several pages in one run
npm run shot -- / --mobile           # 390px viewport -> screenshots/home-mobile.png
npm run shot -- / --viewport         # just the fold, not the full page
```

The dev server must already be running; the script exits non-zero if a page
returns anything other than HTTP 200. Set `BASE_URL` to point at another origin.
Output lands in `screenshots/`, which is gitignored.


## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

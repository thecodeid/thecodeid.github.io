# thecode.id

Source of [thecode.id](https://thecode.id), the website of The Code Indonesia: programming courses, mentorship, custom software, browser-based developer tools, and the portfolio of the person behind it.

Built with [Jekyll](https://jekyllrb.com) and published by GitHub Actions to GitHub Pages on every push to `master`.

## Where things are

Folder names follow the URL they serve.

| Folder or file | What it is | URL |
| --- | --- | --- |
| `index.html` | Homepage; its sections are in `_includes/home/` | `/` |
| `who/` | "Who behind this?" portfolio page | `/who/` |
| `blog/`, `_posts/` | Blog index and the Markdown posts | `/blog/` |
| `tools/` | Developer tools; one file per tool in `tools/pages/` | `/tools/`, `/uuid-generator`, ... |
| `resume/` | Resume pages; the text is Markdown in `resume/content/` | `/resume/` |
| `legal/` | Terms and privacy policy | `/tos/`, `/tos.html`, `/policy.html` |
| `game/` | Situbondo Messenger, a separate Vite + Three.js project | `/game/` |
| _other repositories_ | `thecodeid/io-gateway` and `thecodeid/io-workbench`, added by the deploy workflow | `/gateway/`, `/workbench/` |
| `admin/` | Sveltia CMS for editing blog posts in the browser | `/admin/` |
| `redirects/` | Old addresses that forward to new ones | `/portfolio.html`, `/tools.html` |
| `standalone/` | Self-contained pages that nothing links to | `/components/*.html` |

Shared building blocks:

| Folder or file | What it is |
| --- | --- |
| `_config.yml` | Site name, domain, and defaults |
| `_data/navigation.yml` | Top menu items |
| `_layouts/` | Page shells: `landing` (homepage, terms), `default` (blog, resume), `tool`, `legal` |
| `_includes/` | Reusable pieces: header, footer, loader, homepage sections |
| `assets/css/`, `assets/js/` | Our own styles and scripts, one file per area |
| `assets/img/` | Images, grouped by where they are used; `brand/` holds the logo |
| `assets/vendor/` | Third-party code: CopyGen theme and Font Awesome |
| `scripts/` | Local preview without Ruby |

## Run it locally

```bash
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000>.

Without Ruby, use the lightweight preview instead. It prints the address to open:

```bash
python3 scripts/serve-local.py
```

Neither command builds the game. See [`game/README.md`](game/README.md) for that.

## Common edits

- **Homepage text or prices:** `_includes/home/`. The pay-as-you-go calculator is `assets/js/home.js`.
- **New blog post:** add `_posts/YYYY-MM-DD-title.md`, or use `/admin/`.
- **Menu:** `_data/navigation.yml`.
- **New tool:** add the logic to `assets/js/tools.js` and a page in `tools/pages/`.
- **Moving a page:** keep its `permalink`, or add a page in `redirects/`.
- **Domain:** change `url` in `_config.yml` and `CNAME`, then set the custom domain in the repository's **Settings > Pages**. Deployments from GitHub Actions ignore the `CNAME` file.

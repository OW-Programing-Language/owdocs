# OW Language Documentation

**Live site:** [ow-programing-language.github.io/owdocs](https://ow-programing-language.github.io/owdocs/)  
**French version:** [Documentation OW en français](https://ow-programing-language.github.io/owdocs/fr.html)

Official documentation site for the [OW programming language](https://github.com/OW-Programing-Language/ow-lang).

The site has a searchable, mobile-friendly, **static English/French reference**.
It covers current features from `ow-lang/main`: typed YAML syntax, OOP,
collections, imports, modules and functors, source dependencies, OWUnit and
exceptions, file/model storage, HTTP/desktop interfaces, packaging and the
experimental LLVM native backend. Its 52 bilingual sections also cover
advanced module calculus, detailed text/math/timing APIs, OWUnit assertions,
UI text inputs, the RuntimeExtension SPI, deployment safety, native ABI
constraints, flOW, Night, OWler IDE workflows and example-led recipes. The new native reference covers @Native objects, ARC, FFI, POSIX system services, OWCord/OWChristmas and the compiler compatibility suite.

## Download OWler IDE

The bilingual site includes verified direct links for Windows x64 (EXE/MSI), macOS Apple Silicon (DMG), and Debian/Ubuntu x86-64 (DEB). The canonical [OWler IDE releases page](https://github.com/OW-Programing-Language/OWler-IDE/releases) lists newer builds. Update both pages together when a complete new release is published; do not link predicted filenames before assets exist.

## Live Testing

The new bilingual `owler-live-testing` chapter explains the opt-in continuous OWUnit workflow from OWler PR #10: checked auto-save of `.ow` files, a 900 ms debounce, pass/fail gutter indicators and stale-result handling. [OWler IDE v0.4.0](https://github.com/OW-Programing-Language/OWler-IDE/releases/tag/v0.4.0) is the stable release that includes Live Testing.

## Site structure

| File | Purpose |
|---|---|
| `index.html` | English guide (52 sections) |
| `fr.html` | French guide (the same 52 sections and anchor IDs) |
| `style.css` | Responsive layout and code formatting |
| `docs.js` | Search, mobile navigation and copy-to-clipboard buttons |
| `server.js` | Dependency-free Node.js static host, serving `/owdocs/` |
| `scripts/validate-docs.js` | EN/FR parity, anchors and local links |
| `scripts/server.test.js` | HTTP smoke/security checks |
| `.github/workflows/docs.yml` | CI for docs and server tests |
| `.github/workflows/pages.yml` | Publish static site to GitHub Pages on main |

## Published website

- [OW Documentation — English](https://ow-programing-language.github.io/owdocs/)
- [Documentation OW — français](https://ow-programing-language.github.io/owdocs/fr.html)

The documentation is published on GitHub Pages and updates automatically after
changes to `main` are validated and deployed by GitHub Actions.

## Publish on GitHub Pages

The published site is designed for **GitHub Pages** (pure HTML, CSS and JS;
no Node.js process, database or paid hosting required).

**Live production URL:** <https://ow-programing-language.github.io/owdocs/>

1. On GitHub, open this repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Merge the Pages deployment workflow and run **Publish OW docs to GitHub
   Pages** from the **Actions** tab if it did not trigger automatically.
4. Wait for the deployment job to succeed; the deployed URL appears in
   **Settings → Pages** and the workflow's `github-pages` environment.

After that, **each push to `main` publishes the site automatically**.
The deployment workflow validates both languages and builds a minimal static
artifact containing only `index.html`, `fr.html`, `style.css` and
`docs.js`. Development files (`server.js`, tests and workflows) are **not**
served publicly. Relative links and the EN/FR language switch are compatible
with the `/owdocs/` project-site prefix.

GitHub Pages supports static assets only. `server.js` is used for local
development/testing, not production hosting. No custom domain is required,
but one may be added later via GitHub Pages settings.

## Run locally

Requires Node.js 20+ (no `npm install` needed).

```sh
node server.js
```

Open <http://localhost:3000/owdocs/> (French:
<http://localhost:3000/owdocs/fr.html>). Override the port with `PORT` or
`SERVER_PORT`. `GET /health` returns a JSON health check.

## Validate changes

```sh
node scripts/validate-docs.js
node --test scripts/server.test.js
```

Both pages must have matching 52-section IDs and navigation targets. Never claim
interpreter-only features work in native LLVM: describe the compiled subset
and link the relevant guide in `ow-lang/docs/`.

## Content maintenance

- Use the current [ow-lang source](https://github.com/OW-Programing-Language/ow-lang)
  and executable examples as the primary source of truth. Some older feature
  documents may have stale limitation statements; prefer newer implementation
  notes, working examples and CI when they disagree.
- Edit both `index.html` and `fr.html` together. Preserve matching anchor IDs
  so language switching keeps the selected topic.
- Prefer canonical GitHub Releases links for binaries. The `downloads/`
  directory is only an optional runtime artifact folder; release binaries are
  not committed to `owdocs`.
- Run the validation scripts before opening a PR. CI checks all pull requests.

## Licensing

The OW language source is licensed under the
[MIT license](https://github.com/OW-Programing-Language/ow-lang/blob/main/LICENSE).

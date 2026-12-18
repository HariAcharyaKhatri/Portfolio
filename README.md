# Hari Khatri · Software developer

[Visit the portfolio](https://hariacharyakhatri.github.io/Portfolio/) · [GitHub](https://github.com/HariAcharyaKhatri) · [Instagram](https://www.instagram.com/hariacharyakhatri/) · [LinkedIn](https://www.linkedin.com/in/hariacharyakhatri)

I’m a BCA student based in Mount Abu, Rajasthan. This portfolio collects my web apps, games, and tools. Select a cover to open the project or use **Code** to inspect its repository. Press `/` to search by name, repository, or technology. Press `Esc` to close the search.

## Projects

| Project and source | What it does | Web access |
| --- | --- | --- |
| [Chess Review](https://github.com/HariAcharyaKhatri/Chess-Review) | Analyse games with Stockfish in the browser | [Live app](https://hariacharyakhatri.github.io/Chess-Review/) |
| [BranchVerse](https://github.com/HariAcharyaKhatri/BranchVerse) | Explore branching fantasy stories | [Live app](https://branch-verse.vercel.app/) |
| [Silicon Dynasty](https://github.com/HariAcharyaKhatri/Silicon-Dynasty) | Build a computer company starting in 1952 | [Play](https://hariacharyakhatri.github.io/Silicon-Dynasty/) |
| [Crown & Coin](https://github.com/HariAcharyaKhatri/Coin-Crown) | Manage a medieval economy | [Play the portfolio build](https://hariacharyakhatri.github.io/Portfolio/demos/crown/) |
| [Caligo](https://github.com/HariAcharyaKhatri/Caligo) | Explore a cyberpunk city in a browser RPG | [Play](https://hariacharyakhatri.github.io/Caligo/) |
| [TypeX](https://github.com/HariAcharyaKhatri/TypeX) | Practice typing with a Java desktop tutor | [Setup and source](https://github.com/HariAcharyaKhatri/TypeX#readme) |
| [Tiger’s Gambit](https://github.com/HariAcharyaKhatri/TIGER-GAMBIT) | Play the Nepali board game Bagh-Chal | [Play](https://hariacharyakhatri.github.io/TIGER-GAMBIT/) |
| [Ancient Chess](https://github.com/HariAcharyaKhatri/AncientChess) | Play Chaturanga and classic chess | [Play](https://hariacharyakhatri.github.io/AncientChess/) |
| [Luminary IDE](https://github.com/HariAcharyaKhatri/LuminaryIDE) | Edit code in a Java desktop application | [Documentation](https://hariacharyakhatri.github.io/LuminaryIDE/) |
| [Dimension Detector](https://github.com/HariAcharyaKhatri/DimensionDetector) | Experiment with Android depth measurement | [Prototype and source](https://github.com/HariAcharyaKhatri/DimensionDetector#readme) |
| [Morph](https://github.com/HariAcharyaKhatri/Morph) | Scaffold a Next.js project from a website | [CLI instructions](https://github.com/HariAcharyaKhatri/Morph#readme) |
| [Portfolio](https://github.com/HariAcharyaKhatri/Portfolio) | Browse this collection | [Live site](https://hariacharyakhatri.github.io/Portfolio/) |

## Local preview

Run `python -m http.server 8080` from this directory and visit [localhost](http://localhost:8080/). GitHub Pages serves the files at the root of the repository. There are no build steps for the portfolio.

- The [catalog](js/projects-data.js) holds each exact repository slug, description, stack, image, and destination. Set `live` for a working web deployment, `docs` for a documentation site, or just `platform` for a native application or CLI. Open the destination and confirm that it renders before using `live`.
- The [interface](js/main.js) derives GitHub links, counts, and filters from the catalog. The light or dark choice is saved locally. The contact form opens the visitor’s email application. It does not submit personal information to a server.
- The [stylesheet](css/style.css), original cover illustrations and [Geist font](assets/geist-license.txt) are served locally. Artwork illustrates the projects and does not depict their actual interfaces.

## Crown & Coin demo

The original Pages homepage served raw TypeScript instead of a production application when checked. The [demo](demos/crown/) is a snapshot of [Coin-Crown at f315ac8](https://github.com/HariAcharyaKhatri/Coin-Crown/tree/f315ac8115477bcd4a2e608c5183f76acfd97915). It loads separately from the portfolio. Game data stays in the browser.

To reproduce the demo, check out that revision in a separate directory, run `npm ci` and `npm run build -- --base=./`, then copy the generated `index.html`, `assets/`, `manifest.webmanifest`, and `favicon.svg` into `demos/crown/`. Keep the [dependency notices](demos/crown/NOTICE.txt) in sync. Once the original Pages deployment works, the catalog can point to it directly.

<div align="center">

<a href="https://bigo47025.github.io/disney-quote-generator/"><img src="docs/hero.png" alt="Disney Quote Generator screenshot" width="100%"></a>

# Disney Quote Generator

**Tap the big button for a short, uplifting line from a Disney or Pixar film.**

<a href="https://bigo47025.github.io/disney-quote-generator/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-ec4899?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="Web Speech" src="https://img.shields.io/badge/Web_Speech-8A2BE2?style=for-the-badge">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/disney-quote-generator/)

</div>

A kid-friendly random quote generator with 100 short, uplifting lines from Disney and Pixar films. Big buttons, theme filters, favorites, optional read-aloud, and copy or share. Built for phones and tablets, ages about 6–12.

Unofficial fan project, not affiliated with The Walt Disney Company.

## Features

- Tap **New Quote** for another line, with a short sparkle animation
- Filter by theme: courage, friendship, family, dreams, or funny
- Save favorites on this device (they stay in local storage; nothing is uploaded)
- Hear a quote read aloud with the Web Speech API
- Copy a quote, or share it if the browser supports it

## Privacy

Favorites stay in this browser. There is no account and no server.

## Tech

- JavaScript
- Web Speech API
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/disney-quote-generator.git
cd disney-quote-generator
```

No build step and no packages.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

## Project structure

```text
disney-quote-generator/
├── assets/
│   ├── css/  # styles
│   │   └── styles.css  # The page
│   └── js/  # app code
│       └── app.js  # The page
├── data/  # data files the app reads
│   └── quotes.json  # The verified quote list and source links
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   └── home.png  # Screenshot used in this README
│   ├── hero.png  # README hero image
│   ├── home.png
│   └── social-preview.png  # 1280×640 link preview image
├── tests/  # Data checks, headless Chrome tests, and the screenshot script
│   ├── browser.test.js
│   ├── data.test.js
│   └── shots.js
├── app.js
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
├── quotes.json
├── README.md
└── styles.css
```

## Credits and sources

### Quote sources

Every line is copied from a cited page, not paraphrased. Most come from official [Disney News](https://news.disney.com/quotes) quote lists. A few character names were confirmed with a second source when the official page named only the film. The list, source links, and those notes live in [`data/quotes.json`](data/quotes.json).

Main sources:

- [17 Disney Quotes That Will Never Get Old](https://news.disney.com/17-disney-quotes-that-will-never-get-old)
- [Disney•Pixar Quotes to Inspire Your Day](https://news.disney.com/disney-pixar-quotes-to-inspire-your-day)
- [The 15 Most Important Disney Quotes, According to You](https://news.disney.com/the-15-most-important-disney-quotes-according-to-you)
- [20 Beautiful Love Quotes From Disney Movies](https://news.disney.com/20-beautiful-love-quotes-from-disney-movies)
- [Disney Princess Movie Quotes to Live By](https://news.disney.com/disney-princess-movie-quotes-to-live-by)
- Film-specific Disney News lists for Toy Story, Finding Nemo, The Lion King, Moana, Aladdin, Frozen, Cinderella, Mulan, Tangled, Beauty and the Beast, The Little Mermaid, Peter Pan, and Winnie the Pooh
- [Finding Nemo quotes on IMDb](https://www.imdb.com/title/tt0266543/quotes/), used for one well-known line from a speech Disney News also printed in part

Scary or mature lines were left out on purpose.

## License

Released under the [MIT License](LICENSE).

MIT. See [LICENSE](LICENSE).

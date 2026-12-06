<div align="center">

![Disney Quote Generator on a phone, showing a Ratatouille quote](docs/home.png)

[![Live](https://img.shields.io/badge/Live_app-GitHub_Pages-ffd56a?style=flat-square&labelColor=2a1570)](https://bigo47025.github.io/disney-quote-generator/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square&labelColor=2a1570)](LICENSE)

</div>

# Disney Quote Generator

A kid-friendly random quote generator with 100 short, uplifting lines from Disney and Pixar films. Big buttons, theme filters, favorites, optional read-aloud, and copy or share. Built for phones and tablets, ages about 6–12.

**[Open the live app](https://bigo47025.github.io/disney-quote-generator/)**

Unofficial fan project, not affiliated with The Walt Disney Company.

## What you can do

- Tap **New Quote** for another line, with a short sparkle animation
- Filter by theme: courage, friendship, family, dreams, or funny
- Save favorites on this device (they stay in local storage; nothing is uploaded)
- Hear a quote read aloud with the Web Speech API
- Copy a quote, or share it if the browser supports it

## Quote sources

Every line is copied from a cited page, not paraphrased. Most come from official [Disney News](https://news.disney.com/quotes) quote lists. A few character names were confirmed with a second source when the official page named only the film. The list, source links, and those notes live in [`quotes.json`](quotes.json).

Main sources:

- [17 Disney Quotes That Will Never Get Old](https://news.disney.com/17-disney-quotes-that-will-never-get-old)
- [Disney•Pixar Quotes to Inspire Your Day](https://news.disney.com/disney-pixar-quotes-to-inspire-your-day)
- [The 15 Most Important Disney Quotes, According to You](https://news.disney.com/the-15-most-important-disney-quotes-according-to-you)
- [20 Beautiful Love Quotes From Disney Movies](https://news.disney.com/20-beautiful-love-quotes-from-disney-movies)
- [Disney Princess Movie Quotes to Live By](https://news.disney.com/disney-princess-movie-quotes-to-live-by)
- Film-specific Disney News lists for Toy Story, Finding Nemo, The Lion King, Moana, Aladdin, Frozen, Cinderella, Mulan, Tangled, Beauty and the Beast, The Little Mermaid, Peter Pan, and Winnie the Pooh
- [Finding Nemo quotes on IMDb](https://www.imdb.com/title/tt0266543/quotes/), used for one well-known line from a speech Disney News also printed in part

Scary or mature lines were left out on purpose.

## Privacy

Favorites stay in this browser. There is no account and no server.

## Run it yourself

No build step and no packages.

```bash
git clone https://github.com/Bigo47025/disney-quote-generator
cd disney-quote-generator
python3 -m http.server 8000     # then open http://localhost:8000
```

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The page |
| `quotes.json` | The verified quote list and source links |
| `docs/home.png` | Screenshot used in this README |
| `tests/` | Data checks, headless Chrome tests, and the screenshot script |

## License

MIT. See [LICENSE](LICENSE).

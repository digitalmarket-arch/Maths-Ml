# गणित मार्ग

A website in plain Hindi and plain English that teaches the maths behind AI. The reader chooses the language with a button at the top of every page. Every lesson has an experiment: move something, see what changes, then read the formula.

It is a set of plain web pages. Nothing has to be built, and no program has to be installed to publish it.

## Open the site on your computer

You need [Node.js](https://nodejs.org), version 22 or newer. It is a free program that runs JavaScript outside a browser.

1. On GitHub, press the green button **Code**, then **Download ZIP**, and unpack the file.
2. Open a terminal (the window in which you type commands) in the unpacked folder.
3. Type `node tools/serve.mjs` and press Enter.
4. Open <http://localhost:8000/ganit-marg/> in your browser.

To stop it, press Ctrl + C in the terminal. A double click on `index.html` is not enough: a browser does not run the scripts of a page that comes straight from the disk.

## Test the site

```
node --test
```

This recalculates every number that a page shows and compares it with known answers. It also checks that every text stands there in both languages, and compares the words with the list in `plan/glossary.md`. All is well when the end says `fail 0`.

Three more checks need more than Node.js:

| Command | What it does | What it needs |
|---|---|---|
| `node tools/check-pages.mjs` | Opens every page as a phone and as a laptop, in Hindi and in English, presses and drags everything, and saves pictures in `shots/`. Look at the pictures yourself: the program cannot see whether a page looks right. | A browser that a program can steer. Install it once with `npm install --no-save playwright` and `npx playwright install chromium`. |
| `node tools/check-trouble.mjs` | Tries what seldom happens and must still work: no storage, a lost file, very large text, a slow line, keys instead of a finger. | The same browser |
| `node tools/check-videos.mjs` | Asks YouTube whether every video still exists under its title. | The internet |

## Publish the site

GitHub Pages is a free service that shows the files of a repository as a website. It has to be switched on once:

1. On GitHub, open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose the source **Deploy from a branch**.
3. Choose the default branch and the folder **/ (root)**, then press **Save**.

The address of the site appears on the same page. The first time it can take 10 minutes. After that, every change that reaches the default branch is online a few minutes later.

## Where things are

| Place | What it holds |
|---|---|
| `index.html`, `home/` | the home page and its learning machine |
| `lessons/` | one folder for each lesson: the page, its numbers, its picture, its tests |
| `pages/` | the glossary and other pages |
| `assets/` | what all pages share: styles, fonts, lists of lessons, words and videos, maths functions, sliders and buttons |
| `tools/`, `tests/` | the programs named above |
| `PLAN.md`, `plan/` | what is built, what comes next, and every rule of the site |

To change a text, open the `index.html` of that lesson. Every text stands there twice: Hindi in `<span class="hi">`, English in `<span class="en">`. Change both, so that they say the same. To change a number, open its `lesson.js`. The tests then name the place in the page that still shows the old number.

## Licences

The fonts Mukta, Baloo 2 and Kalam are used under the SIL Open Font License 1.1 (`assets/fonts/`). KaTeX, which draws the formulas, is used under the MIT License (`assets/vendor/katex/LICENSE`). The videos belong to their makers and are played by YouTube.

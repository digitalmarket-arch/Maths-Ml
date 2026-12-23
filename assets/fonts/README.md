# The fonts of the site

Four font files, all under the SIL Open Font License 1.1 (texts: `OFL-Mukta.txt`, `OFL-Baloo2.txt`, `OFL-Kalam.txt`).

| File | Used for |
|---|---|
| `Mukta-Regular.woff2` | body text |
| `Mukta-SemiBold.woff2` | buttons, labels, emphasis |
| `Baloo2-Bold.woff2` | headings |
| `Kalam-Regular.woff2` | short handwritten notes inside pictures, the closing line |

The files hold only the signs this site needs, so they stay small. They were made once, like this:

1. Take the sources from the `google/fonts` repository on GitHub: `ofl/mukta/Mukta-Regular.ttf`, `ofl/mukta/Mukta-SemiBold.ttf`, `ofl/baloo2/Baloo2[wght].ttf`, `ofl/kalam/Kalam-Regular.ttf`.
2. Install the tools: `pip install fonttools brotli`.
3. Baloo 2 comes as one file for all weights. Cut out the bold one first:

   ```
   fonttools varLib.instancer 'Baloo2[wght].ttf' wght=700 -o Baloo2-Bold.ttf --update-name-table
   ```

4. Keep only the needed signs, for each of the four files:

   ```
   UNI='U+0020-007E,U+00A0,U+00B0,U+00B1,U+00B2,U+00B3,U+00B7,U+00BD,U+00D7,U+00F7,U+0900-097F,U+03A3,U+03C0,U+200C,U+200D,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20B9,U+2192,U+2202,U+2212,U+221A,U+221E,U+2248,U+2260,U+2264,U+2265,U+25CC'
   pyftsubset IN.ttf --unicodes="$UNI" --layout-features='*' --no-hinting --flavor=woff2 --output-file=OUT.woff2
   ```

`→`, `Σ`, `′` and `✓` are missing from the fonts themselves. The site draws arrows and ticks as small pictures (SVG) and writes Σ and ′ with KaTeX.

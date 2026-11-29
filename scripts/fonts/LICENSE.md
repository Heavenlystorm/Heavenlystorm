# Fonts

The SVG cards embed subsets of Geist and Geist Mono by Vercel, under the
[SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/):

- `geist-regular.woff2`, `geist-semibold.woff2`: Geist, Copyright © 2023 Vercel
  ([github.com/vercel/geist-font](https://github.com/vercel/geist-font))
- `geist-mono.woff2`: Geist Mono, Copyright © 2023 Vercel

The subsets keep printable ASCII and a few punctuation marks. They are made with
`tools/subset_fonts.py`; `metrics.json` holds their advance widths for text layout.

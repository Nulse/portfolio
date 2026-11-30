# Design system (30/11/2026)

The first versions were explored in one hand-written stylesheet, about 1,200 lines. That suited a week of variants, and left Tailwind installed but unused. Once the direction was chosen, the styles moved to tokens, utilities and typed components.

- Tokens in `@theme`, with the default colours, sizes and breakpoints removed. Fifteen near-identical sizes became nine, and as many clamps became five fluid spacings.
- Colours in OKLCH, mixes in OKLab: in OKLCH, Chrome drops the hue of a colour mixed with `transparent`. `check-css` refuses any other notation. The favicon stays in hex, being a standalone SVG file.
- CVA for components with variants. No `tailwind-merge`: components do not accept a class that competes with their own look, only placement.
- Hand-written CSS stays in `@layer components`, in one file per effect. A utility on the same element always wins.
- The level of a title and its size are separate props.
- Screens compared before and after, at four widths. Two regressions found that way, neither caught by the tests: the contact motif had lost its place, and a mark wrapped on mobile.

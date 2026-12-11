# Large text on Android (04/12/2026)

A visitor reported the problem from a Samsung phone set to a large text size. Chrome on Android then zooms the whole page, and the layout gets about 280 CSS pixels of width. The name of the current step in the header showed one letter, and the paragraphs ran past the right edge.

The cause was the bar of steps at the bottom of the screen. Its labels would not shrink, and a grid item keeps the width of its widest child by default, so the bar stretched the whole column. The overflow test did not see it: `<main>` clips what overflows sideways, so the page never got wider.

- Under 18rem of width, the header drops the name of the section. A container query decides, so a phone with normal settings (360 pixels) keeps it.
- The label of the current step is cut with an ellipsis instead of pushing the bar. The other steps show their number only.
- The e-mail address may break after the @, and the step titles shrink with the screen.
- A test opens every page at 280 pixels and reports any visible text past the edge, including text clipped by `<main>`. Without the fixes, it lists 12 elements.

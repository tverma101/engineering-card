---
name: engineering-card
description: Create compact, one-page HTML reference cards in the engineering-drawing style shared by Andrej Karpathy on X. Use for visual summaries, technical explainers, comparisons, assessments, and specification sheets.
---

# Engineering card

Use `assets/template.html` as the layout source. Replace all bracketed placeholders with content about the user's topic. This skill controls presentation, not the subject or conclusions.

- Preserve the white landscape sheet, double coordinate border (1–8 and A–D), square panels, lettered dark headers, thin rules, and lower-right drawing title block.
- Use two asymmetric rows: A/B/C above D/E/F. The bottom-right column contains F and the title block. Adapt panel widths and heights when necessary; keep a single coherent sheet.
- Give each panel one purpose. Prefer diagrams, annotated examples, compact tables, timelines, or measured scales over long prose. Use the supplied CSS primitives and inline SVG where appropriate.
- Use compact sans-serif text; monospace for identifiers, measurements and metadata. Navy/gray are structural colors, blue for positive or explanatory annotations, red for errors or cautions. No gradients, rounded cards, shadows, oversized hero titles, or ornamental icons.
- Preserve factual accuracy, units, sources, and uncertainty. Never invent measurements, evidence, or citations. Label illustrative diagrams as such.
- Deliver self-contained HTML with inline CSS and no external dependencies. If an image is requested, render the actual HTML at 2× device scale; do not redraw the sheet with an image model.
- Inspect the rendered sheet for clipping, overflow, illegible text, and missing placeholders. Shorten copy or adjust the grid before reducing type size.

Credit: visual reference shared by [Andrej Karpathy on X](https://x.com/karpathy/status/2105819303471976479). This is an independent HTML adaptation, not an official Karpathy or ASD template.

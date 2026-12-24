# Engineering Card

A compact Agent Skill for producing one-page technical reference sheets in HTML, inspired by the engineering-drawing card shared by **[Andrej Karpathy on X](https://x.com/karpathy/status/2105819303471976479)**.

![Blank engineering card template](assets/preview.png)

## What it does

The skill uses `assets/template.html` as a topic-neutral layout source and guides an agent to produce a compact, self-contained HTML reference card. The layout preserves the white landscape sheet, coordinate border, square panels, compact tables, diagrams, measured scales, and lower-right drawing title block.

## Install as an agent skill

Clone or download this repository, then copy `SKILL.md` and `assets/` into your agent's skills directory under a folder named `engineering-card`.

Example for Claude Code:

```sh
git clone --depth 1 https://github.com/tverma101/engineering-card.git
mkdir -p ~/.claude/skills/engineering-card
cp engineering-card/SKILL.md ~/.claude/skills/engineering-card/
cp -R engineering-card/assets ~/.claude/skills/engineering-card/
```

For other agents, copy the same files into that host's skills directory. Keep the folder name `engineering-card` so it matches the skill metadata. You can also open `assets/template.html` directly in a browser and edit the HTML without installing the skill.

## Use

Example request: “Use engineering-card to explain this topic as a compact reference sheet. Export HTML and a PNG.”

The output should be a self-contained HTML file with inline CSS and no external dependencies. When a PNG is requested, render the actual HTML at 2× device scale rather than redrawing it with an image model.

## Verify print layout (optional development check)

The delivered HTML has no runtime dependencies. To run the regression check for
printed table content and one-page A3 output in Chromium, install Node.js 22+
and run:

```sh
npm ci
npx playwright install chromium
npm test
```

## Files

- `SKILL.md` — agent instructions and triggering metadata.
- `assets/template.html` — self-contained, topic-neutral layout and component examples.
- `assets/preview.png` — actual browser rendering of the blank template.
- `LICENSE` — MIT license for this implementation.

## Credit

Visual inspiration: Andrej Karpathy ([@karpathy](https://x.com/karpathy)), [original X post](https://x.com/karpathy/status/2105819303471976479), featuring an engineering-style overview of ASD-STE100. The layout here is independently implemented from the visual reference; it is not his original source code or an official ASD specification. No endorsement implied. The original reference image is not redistributed.

## License

This implementation is released under the [MIT License](LICENSE).

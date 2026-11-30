# Design Skills

Open, portable Agent Skills for making better digital products.

This is a standalone design-practice library. Every skill must be useful in a
compatible coding agent without a DesignMD account, key, MCP server, private
catalog, or hosted service. Optional DesignMD integrations never define a
skill's core value.

## Planned first release

- **Foundations:** design context, visual hierarchy, typography, layout and
  spacing, color and contrast, and accessible interfaces.
- **Workflows:** interface critique, responsive design, interaction and motion,
  forms and validation, loading/empty/error states, and design-system audits.

The library starts small by design. A useful, tested skill is more valuable than
a large prompt directory.

The public roadmap is [docs/PLAN.md](docs/PLAN.md). Update it when scope or release criteria change rather than creating an undocumented parallel plan.

## How the upgraded skills work

Visual hierarchy, typography, layout and spacing, and color and contrast use
an expert shape: a decision procedure keyed on context, exact rules with
numbers and reasons, taste kept separate from defects, signature checks, a
step that verifies the rendered page, and a fixed output format. Each ships
`references/` with thresholds, named failures and before/after examples,
plus four shared references (severity scale, content stress set,
render-verify procedure and state matrix) copied from `shared/references/`
so every skill works when installed alone.

## Influences

All skill text is written for this library. Ideas were shaped by public work
including Impeccable, Anthropic's frontend-design skill, Jakub Krehel's
skills, Dembrandt, Vercel's Web Interface Guidelines, Material Design, Radix
Colors, Refactoring UI, Every Layout, Practical Typography, WCAG and APCA.
Each skill's `provenance.json` records which idea came from where.

## Access and licensing

All public skills are free to read, install, adapt, and contribute to under the
license declared for their files. Original work uses the MIT License. Adapted
work retains its upstream license, copyright, notices, and change record.

Paid DesignMD products are separate managed capabilities, not gates around
basic design knowledge.

## Status

No skill is released merely because its directory exists. Metadata, validation,
behavior evidence, provenance, and release status must agree.

See [Product principles](docs/PRODUCT.md), [Quality policy](QUALITY.md), and
[Contributing](CONTRIBUTING.md).

## Install and contribute

The repository uses the existing open Agent Skills ecosystem rather than a
custom installer. Inspect the catalog with:

```sh
npx skills add The-DesignMD-Co/designmd-skills --list
```

Then install only the skill or skills you want. See [Installation](docs/INSTALL.md)
for examples and [Compatibility](docs/COMPATIBILITY.md) for the difference
between installer support and tested agent behavior.

New skills should start from a concrete design problem and preserve a narrow,
portable scope. See [Growth and contribution loop](docs/GROWTH.md). Use the lightweight skill-request issue form when you have a repeated problem to solve, or the skill-proposal form when you are ready to define a new workflow in detail.

Bootstrap skill packages are restricted to inert `.md`, `.json`, and `.txt`
content. Repository checks reject symlink traversal, executable/binary payloads,
and known credential/private-key signatures inside `skills/`.

See [Versioning](VERSIONS.md) for per-skill and compatibility evidence rules.

## Catalog

<!-- BEGIN GENERATED CATALOG -->
### Foundations

| Skill | Outcome | Status | Version |
| --- | --- | --- | --- |
| [Accessible Interface](skills/accessible-interface/DESIGN.md) | Design and review inclusive interfaces for keyboard, screen-reader, cognitive, and visual access. | experimental | 0.1.0 |
| [Color and Contrast](skills/color-and-contrast/DESIGN.md) | Build and review interface color as named roles with measured contrast, consistent state changes and a sparing accent. Use when text is hard to read, grays multiply, the brand color is on everything, states or statuses rely on hue alone, text sits on images, or a dark theme needs checking. | experimental | 0.2.0 |
| [Design Context](skills/design-context/DESIGN.md) | Capture the product, users, constraints, and design direction before making interface decisions. | experimental | 0.1.0 |
| [Layout and Spacing](skills/layout-and-spacing/DESIGN.md) | Build and review layouts whose spacing, grouping and alignment show how content relates, using a spacing scale and checks on computed values. Use when padding and gaps are inconsistent, cards are nested in cards, things look slightly misaligned, a layout breaks between breakpoints, or long content blows out a row. | experimental | 0.2.0 |
| [Typography](skills/typography/DESIGN.md) | Set and review interface type with measurable rules for size, line length, line height, tracking, weight and numerals. Use when headings and labels blur together, text is cramped or hard to read, there are too many one-off font sizes, dark-mode text looks off, or a font change is planned. | experimental | 0.2.0 |
| [Visual Hierarchy](skills/visual-hierarchy/DESIGN.md) | Fix flat, noisy or mis-prioritized screens so reading order and the one primary action are clear at a glance. Use when everything looks equally important, buttons compete, a dashboard is hard to scan, or headings do not outline the page. | experimental | 0.2.0 |

### Workflows

| Skill | Outcome | Status | Version |
| --- | --- | --- | --- |
| [Design System Audit](skills/design-system-audit/DESIGN.md) | Audit a design system for token, component, accessibility, documentation, and adoption inconsistencies. | experimental | 0.1.0 |
| [Forms and Validation](skills/forms-and-validation/DESIGN.md) | Design and review forms that reduce effort, prevent errors, explain recovery, and preserve user input. | experimental | 0.1.0 |
| [Interaction and Motion](skills/interaction-and-motion/DESIGN.md) | Design purposeful interaction feedback and motion that clarify cause, state, continuity, and control. | experimental | 0.1.0 |
| [Interface Critique](skills/interface-critique/DESIGN.md) | Critique an existing interface against user goals and return prioritized, evidence-based improvements. | experimental | 0.1.0 |
| [Loading, Empty, and Error States](skills/loading-empty-error-states/DESIGN.md) | Design useful loading, empty, error, and recovery states that keep users oriented and able to act. | experimental | 0.1.0 |
| [Responsive Design](skills/responsive-design/DESIGN.md) | Design and verify responsive interfaces that adapt content, interaction, and layout across constraints. | experimental | 0.1.0 |
<!-- END GENERATED CATALOG -->

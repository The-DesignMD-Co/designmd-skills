# Roadmap

Design Skills is a free library of Agent Skills that help coding agents make
better product-design decisions. Every skill works on its own, with no
account, key, MCP server or hosted service.

## Principles

- Each skill does one job, has clear boundaries, and returns a defined
  output.
- Rules are checkable: a number with a unit, a test, or something you can
  observe on the rendered page, plus the reason and the fix.
- Exact rules and taste are kept apart. Taste is reported only when it breaks
  the project's own written system.
- All text is written for this library. Sources that shaped an idea are
  credited in each skill's `provenance.json`; adapted material, if any, keeps
  its license and notices.
- Quality status follows evidence (see [QUALITY.md](../QUALITY.md)).

## Now: expert skills, phase 1

- [x] Shared references shipped in every upgraded skill: severity scale,
      content stress set, render-verify procedure, state matrix.
- [x] Four foundation skills rebuilt to the expert shape (decision procedure,
      exact rules, taste, signature checks, rendered check, output format,
      plus thresholds, failures and examples references): visual hierarchy,
      typography, layout and spacing, color and contrast.
- [x] Validation keeps shared copies identical and reference links resolvable.

## Next: phase 2

- Rebuild the remaining eight skills to the same shape: forms and validation;
  loading, empty and error states; interface critique (scoring rubric and a
  change-only review mode); interaction and motion; accessible interface;
  design context; responsive design; design-system audit.
- Behavior fixtures: a flawed snippet plus the findings a skill must report
  and the taste findings it must not.
- Update the skill template to the expert shape.

## Later

- An interface copy (UX writing) skill.
- A product UI pack: dashboard density, data tables, onboarding and
  activation, product navigation, notifications, settings.
- Email and ads, after the product UI pack.
- Behavioral evidence in named agents, so skills can move from experimental
  to curated and official.

## Out of scope

- A custom installer, website or MCP registry. Distribution uses the open
  `skills` CLI and GitHub.
- Paid gates on design knowledge. Paid DesignMD services stay optional and
  separate.

## Install

```sh
npx skills add The-DesignMD-Co/designmd-skills --list
npx skills add The-DesignMD-Co/designmd-skills --skill visual-hierarchy
```

## Change control

When the plan changes, update this file in the same pull request.

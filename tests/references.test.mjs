import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { validateSkillReferences } from "../scripts/lib/validation.mjs";

async function fixture(files) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "design-skills-refs-"));
  for (const [relative, content] of Object.entries(files)) {
    const target = path.join(root, relative);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content);
  }
  return root;
}

test("accepts identical shared copies and resolvable reference links", async (t) => {
  const root = await fixture({
    "shared/references/severity.md": "# Severity\n",
    "skills/example/references/severity.md": "# Severity\n",
    "skills/example/references/thresholds.md": "# Numbers\n",
  });
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const text = "See `references/thresholds.md` and `references/severity.md`.";
  assert.deepEqual(await validateSkillReferences(root, "example", text), []);
});

test("rejects a shared copy that drifted from the canonical file", async (t) => {
  const root = await fixture({
    "shared/references/severity.md": "# Severity\n",
    "skills/example/references/severity.md": "# Severity, edited locally\n",
  });
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const errors = await validateSkillReferences(root, "example", "");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /references\/severity\.md differs from shared/);
});

test("rejects a SKILL.md link to a reference file that does not exist", async (t) => {
  const root = await fixture({
    "skills/example/references/thresholds.md": "# Numbers\n",
  });
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const errors = await validateSkillReferences(root, "example", "Read `references/failures.md`.");
  assert.deepEqual(errors, ["example: SKILL.md points to missing references/failures.md"]);
});

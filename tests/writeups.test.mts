import assert from "node:assert/strict";
import test from "node:test";
import {
  extractTableOfContents,
  getWriteups,
  renderWriteupMarkdown,
} from "../src/lib/writeups.ts";

test("every published writeup has a valid frontmatter", () => {
  const writeups = getWriteups();

  assert.ok(writeups.length > 0);
  for (const writeup of writeups) {
    assert.match(writeup.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(writeup.title);
    assert.ok(writeup.category);
    assert.ok(writeup.platform);
    assert.ok(writeup.difficulty);
  }
});

test("the Markdown render emits no raw HTML", async () => {
  const html = await renderWriteupMarkdown(
    "# Title\n\n<script>alert('xss')</script>\n\nRaw <em>text</em>.\n\n`<b>code</b>`"
  );

  assert.doesNotMatch(html, /<script|<em>/i);
  assert.match(html, /<h1 id="title">Title<\/h1>/);
  assert.match(html, /&lt;b>code&lt;\/b>/);
});

test("headings receive unique anchors usable by the TOC", async () => {
  const html = await renderWriteupMarkdown(
    "## Phase 1: Analysis\n\n### Step 1: memory\n\n## Phase 1: Analysis\n\n## Result"
  );

  const toc = extractTableOfContents(html);

  assert.deepEqual(
    toc.map((entry) => entry.id),
    ["phase-1-analysis", "step-1-memory", "phase-1-analysis-2", "result"]
  );
  assert.deepEqual(
    toc.map((entry) => entry.depth),
    [2, 3, 2, 2]
  );
  assert.equal(toc[0].label, "Phase 1: Analysis");
});

test("every structured writeup produces a non-empty TOC", async () => {
  for (const writeup of getWriteups()) {
    if (!/^#{2,3} /m.test(writeup.content)) {
      continue;
    }

    const html = await renderWriteupMarkdown(writeup.content);
    const toc = extractTableOfContents(html);
    assert.ok(toc.length > 0, `Empty TOC for ${writeup.slug}`);
  }
});

test("the Markdown render blocks dangerous link protocols", async () => {
  const html = await renderWriteupMarkdown(
    "[attack](javascript:alert(1))\n\n![image](data:image/svg+xml,<svg onload=alert(1)>)\n\n[safe link](/writeups)"
  );

  assert.doesNotMatch(html, /(?:href|src)="(?:javascript|data):/i);
  assert.match(html, /attack/);
  assert.match(html, /href="\/writeups"/);
});

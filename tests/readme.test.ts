import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

function examples(directory: string) {
  const readme = readFileSync(join(directory, "README.md"), "utf8");
  return Array.from(
    readme.matchAll(/^```tsx?\r?\n([\s\S]*?)^```/gm),
    (match) => match[1],
  );
}

it("compiles the public README examples and renders them without an SDK", () => {
  const directory = mkdtempSync(".readme-");
  try {
    const snippets = {
      panel: examples("."),
      core: examples("packages/core"),
      buttons: examples("packages/components"),
      insights: examples("packages/integrations/analytics-appinsights"),
    };
    expect(Object.values(snippets).map((blocks) => blocks.length)).toEqual([
      1, 1, 1, 3,
    ]);
    const files = Object.entries(snippets).flatMap(([name, blocks]) =>
      blocks.map((source, index) => {
        const file = join(directory, name + index + ".tsx");
        writeFileSync(file, source);
        return file;
      }),
    );
    const result = spawnSync(
      process.execPath,
      [
        "node_modules/typescript/bin/tsc",
        "--strict",
        "--module",
        "NodeNext",
        "--target",
        "ES2022",
        "--jsx",
        "react-jsx",
        "--types",
        "react",
        ...files,
      ],
      { encoding: "utf8" },
    );
    expect(result.status, result.stdout + result.stderr).toBe(0);

    const output = execFileSync(process.execPath, ["--input-type=module"], {
      cwd: directory,
      encoding: "utf8",
      input: `
        import { createElement as h } from "react";
        import { renderToStaticMarkup as render } from "react-dom/server";
        import { ExamplePanel } from "./panel0.js";
        import { SaveButton } from "./buttons0.js";
        import { HelpButton } from "./core0.js";
        import { CheckoutAnalytics } from "./insights0.js";
        import { CheckoutButton } from "./insights1.js";
        import { events } from "./insights2.js";

        const checkout = h(CheckoutAnalytics, { client: { trackEvent() {} } }, h(CheckoutButton));
        console.log(JSON.stringify({
          events,
          html: [h(ExamplePanel), h(SaveButton, { onSave() {} }), h(HelpButton), checkout].map(el => render(el)),
        }));
      `,
    });
    const { events, html } = JSON.parse(output);
    expect(events).toEqual([{ name: "demo", props: { source: "header" } }]);
    for (const [index, label] of [
      "Launch runbook",
      "Save",
      "Help",
      "Checkout",
    ].entries()) {
      const container = document.createElement("div");
      container.innerHTML = html[index];
      expect(container.querySelector("button")).toHaveAccessibleName(label);
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}, 60000);

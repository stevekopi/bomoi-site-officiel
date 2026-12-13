import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../app/pricing.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { subscriptionQuote } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("monthly subscription applies the team rate at each commercial boundary", () => {
  for (const [users, name, rate, total] of [
    [2, "Essentiel", 30, 60],
    [3, "Business", 25, 75],
    [10, "Business", 25, 250],
    [29, "Business", 25, 725],
    [30, "Enterprise", 20, 600],
    [50, "Enterprise", 20, 1000],
    [51, "Enterprise", null, null],
    [100, "Enterprise", null, null],
  ]) {
    assert.deepEqual(subscriptionQuote(users), { users, name, rate, total });
  }
});

test("an invalid team size cannot produce a subscription price", () => {
  for (const users of [0, 1, -2, 2.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(subscriptionQuote(users), null);
  }
});

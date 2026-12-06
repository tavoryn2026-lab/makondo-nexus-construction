import { expect, test } from "@playwright/test";
import { UNLAYER_SOURCE } from "../../src/lib/legacy-css";

const unlayer = new Function(`return ${UNLAYER_SOURCE}`)() as (css: string) => string;

test.describe("unlayer (styles for browsers without cascade layers)", () => {
  test("removes layer statements and wrappers, keeping rules in order", () => {
    const css =
      "@layer theme,base,utilities;@layer base{body{color:red}}a{b:c}@layer utilities{.p-1{padding:1px}@media (min-width:1px){.m{margin:0}}}";
    expect(unlayer(css)).toBe(
      "body{color:red}a{b:c}.p-1{padding:1px}@media (min-width:1px){.m{margin:0}}",
    );
  });

  test("leaves strings and nested blocks alone", () => {
    const css = '@layer base{.x::after{content:"@layer y{"}@supports (a:b){.y{c:d}}}';
    expect(unlayer(css)).toBe('.x::after{content:"@layer y{"}@supports (a:b){.y{c:d}}');
  });
});

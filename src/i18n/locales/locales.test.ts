import { expect, it, describe } from "vitest";
import en from "./en.json";
import de from "./de.json";
import { projects } from "../../data/projects";

function getKeys(obj: object, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    typeof value === "object" && value !== null
      ? getKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}
describe("translation", () => {
  it("has the same keys in English and German", () => {
    const enKeys = getKeys(en).sort();
    const deKeys = getKeys(de).sort();
    expect(deKeys).toEqual(enKeys);
  });
  it("has a title for every project in both languages", () => {
    for (const project of projects) {
      const path = `projects.${project.slug}.title`;
      expect(en).toHaveProperty(path);
      expect(de).toHaveProperty(path);
    }
  });
});

import "@testing-library/jest-dom/vitest";
import "../i18n/config";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => {
  cleanup();
});

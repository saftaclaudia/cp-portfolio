import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../context/LanguageContext";
import { ThemeProvider } from "../context/ThemeContext";
import Header from "./Header";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";

function renderHeader() {
  render(
    <ThemeProvider>
      <LanguageProvider>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("theme", "light");
  localStorage.setItem("language", "en");
});

describe("Header", () => {
  it("switches the menu to German", async () => {
    const user = userEvent.setup();
    renderHeader();
    const nav = screen.getByRole("navigation");

    expect(
      within(nav).getByRole("link", { name: "Contact" }),
    ).toBeInTheDocument();

    const buttons = screen.getAllByRole("button", { name: "Switch language" });
    await user.click(buttons[0]);
    expect(
      within(nav).getByRole("link", { name: "Kontakt" }),
    ).toBeInTheDocument();
  });

  it("remembers the chosen language", async () => {
    const user = userEvent.setup();
    renderHeader();
    const buttons = screen.getAllByRole("button", { name: "Switch language" });
    expect(localStorage.getItem("language")).toBe("en");
    await user.click(buttons[0]);

    expect(localStorage.getItem("language")).toBe("de");
  });
});

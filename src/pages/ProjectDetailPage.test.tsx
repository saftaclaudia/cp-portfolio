import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProjectDetailPage from "./ProjectDetailPage";
import { describe, expect, it } from "vitest";
import en from "../i18n/locales/en.json";
import { rename } from "fs";

function renderProject(slug: string) {
  render(
    <MemoryRouter initialEntries={[`/projects/${slug}`]}>
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProjectDetailPage", () => {
  it("shows the title of an existing project", () => {
    renderProject("meditrack");
    const title = screen.getByRole("heading", { level: 1 });
    expect(title).toHaveTextContent(en.projects.meditrack.title);
  });

  it("shows the 404 page for unknown project", () => {
    renderProject("notexisting");
    const title = screen.getByRole("heading", { level: 1 });
    expect(title).toHaveTextContent("Page not found");
  });

  it("links to the next project", () => {
    renderProject("meditrack");
    const link = screen.getByRole("link", { name: /next project/i });
    expect(link).toHaveAttribute("href", "/projects/art-portfolio");
  });

  it("links from the last project to the first one", () => {
    renderProject("interactive-resume");
    const link = screen.getByRole("link", { name: /next project/i });
    expect(link).toHaveAttribute("href", "/projects/meditrack");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";
import Contact from "./Contact";

describe("Contact", () => {
  it("shows an error for every empty field", async () => {
    const user = userEvent.setup();

    render(<Contact />);

    await user.click(screen.getByRole("button", { name: "Send message" }));

    const errors = screen.getAllByText("This field is required");
    expect(errors).toHaveLength(3);
  });

  it("shows an error for invalid email", async () => {
    const user = userEvent.setup();

    render(<Contact />);
    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Email"), "Ana.yahoo");
    await user.type(screen.getByLabelText("Message"), "Hello");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Please enter a valid email")).toBeInTheDocument();
  });
});

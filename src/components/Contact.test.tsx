import { render, screen } from "@testing-library/react";
import { beforeEach, describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import Contact from "./Contact";
import emailjs from "@emailjs/browser";

vi.mock("@emailjs/browser", () => ({
  default: { send: vi.fn() },
}));

beforeEach(() => {
  vi.mocked(emailjs.send).mockReset();
  vi.useRealTimers();
});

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

  it("sends the message and shows a confirmation", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Email"), "ana@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello");
    vi.setSystemTime(Date.now() + 4000);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(emailjs.send).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByText("Thanks! Your message has been sent."),
    ).toBeInTheDocument();
  });

  it("does not send when submitted too fast", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Email"), "ana@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello");

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it("shows an error when sending fails", async () => {
    vi.mocked(emailjs.send).mockRejectedValue(new Error("fail"));
    const user = userEvent.setup();
    render(<Contact />);
    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Message"), "Hello");
    await user.type(screen.getByLabelText("Email"), "ana@example.com");
    vi.setSystemTime(Date.now() + 4000);

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(emailjs.send).toHaveBeenCalledTimes(1);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Something went wrong.",
    );
  });
});

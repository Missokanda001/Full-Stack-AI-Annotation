
/**
 * @jest-environment jsdom
 */

import { render, screen } from "@testing-library/react";
import Home from "../../pages/index";

describe("Home page", () => {

  test("renders the homepage successfully", () => {
    const { container } = render(<Home />);

    expect(container).not.toBeEmptyDOMElement();
  });

  test("displays the main heading", () => {
    render(<Home />);

    const heading = screen.getByRole("heading", {
      name: "Hello World!",
      level: 1,
    });

    expect(heading).toBeInTheDocument();
    expect(heading).toBeVisible();
  });

  test("displays the welcome message", () => {
    render(<Home />);

    const message = screen.getByText(
      "Welcome to my first Next.js application."
    );

    expect(message).toBeInTheDocument();
    expect(message).toBeVisible();
  });

  test("uses the correct paragraph element", () => {
    render(<Home />);

    const message = screen.getByText(
      "Welcome to my first Next.js application."
    );

    expect(message.tagName).toBe("P");
  });

  test("contains exactly one main heading", () => {
    render(<Home />);

    const headings = screen.getAllByRole("heading", {
      level: 1,
    });

    expect(headings).toHaveLength(1);
  });

  test("matches the saved homepage snapshot", () => {
    const { asFragment } = render(<Home />);

    expect(asFragment()).toMatchSnapshot();
  });
});

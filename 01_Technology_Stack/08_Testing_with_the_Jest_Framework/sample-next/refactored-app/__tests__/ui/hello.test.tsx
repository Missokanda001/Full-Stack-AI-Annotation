
/**
 * @jest-environment jsdom
 */

import { render, screen } from "@testing-library/react";
import Hello from "../../pages/hello";

describe("Hello page", () => {
  test("renders successfully", () => {
    const { container } = render(<Hello />);

    expect(container).not.toBeEmptyDOMElement();
  });

  test("displays the Hello World message", () => {
    render(<Hello />);

    expect(
      screen.getByText("Hello World!")
    ).toBeInTheDocument();
  });

  test("matches the saved snapshot", () => {
    const { asFragment } = render(<Hello />);

    expect(asFragment()).toMatchSnapshot();
  });
});

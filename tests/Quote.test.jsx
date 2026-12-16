import { fireEvent, render, screen } from "@testing-library/react";
import Quote, { QUOTES } from "../src/components/Quote";

describe("Quote", () => {
  test("renders the first quote deterministically on initial mount and forwards className", () => {
    const { container } = render(<Quote className="bottom-center" />);
    expect(screen.getByText(/Focus on the journey, not the destination\./i)).toBeInTheDocument();
    expect(container.firstChild).toHaveClass("quote", "bottom-center");
  });

  test("cycles deterministically through quotes when clicking next", () => {
    render(<Quote initialIndex={QUOTES.length - 1} />);
    expect(screen.getByText(new RegExp(QUOTES[QUOTES.length - 1]))).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /next quote/i }));
    expect(screen.getByText(new RegExp(QUOTES[0]))).toBeInTheDocument();
  });
});

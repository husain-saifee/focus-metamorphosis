import { render, screen } from "@testing-library/react";
import MetamorphosisCircle from "../src/components/MetamorphosisCircle";

describe("MetamorphosisCircle", () => {
  test("forwards className and exposes accessible progressbar values", () => {
    const { container } = render(
      <MetamorphosisCircle progress={0.5} className="center" />
    );
    expect(container.firstChild).toHaveClass("metamorphosis-circle", "center");

    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar).toHaveAttribute("aria-valuenow", "50");
  });

  test.each([
    [undefined, "Egg stage", "0"],
    [Number.NaN, "Egg stage", "0"],
    [-0.5, "Egg stage", "0"],
    [0, "Egg stage", "0"],
    [0.32, "Egg stage", "32"],
    [0.33, "Caterpillar stage", "33"],
    [0.65, "Caterpillar stage", "65"],
    [0.66, "Chrysalis stage", "66"],
    [0.99, "Chrysalis stage", "99"],
    [1, "Butterfly!", "100"],
    [1.5, "Butterfly!", "100"],
  ])(
    "renders correct stage and clamped percentage for progress=%p",
    (progress, expectedAlt, expectedValue) => {
      render(<MetamorphosisCircle progress={progress} />);
      expect(screen.getByAltText(expectedAlt)).toBeInTheDocument();
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuenow",
        expectedValue
      );
    }
  );
});

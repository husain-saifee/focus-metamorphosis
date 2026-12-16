import { fireEvent, render, screen } from "@testing-library/react";
import Notifications from "../src/components/Notifications";

describe("Notifications", () => {
  test("renders notification items with type classes and forwards className", () => {
    const messages = [
      { id: 1, type: "warning", text: "Please face the screen!" },
      { id: 2, type: "success", text: "Focus session complete!" },
      { id: 3, type: "error", text: "No face detected!" },
    ];
    const { container } = render(
      <Notifications messages={messages} className="bottom-right" />
    );

    expect(container.firstChild).toHaveClass("notifications", "bottom-right");
    expect(screen.getByText("Please face the screen!")).toHaveClass(
      "notification",
      "warning"
    );
    expect(screen.getByText("Focus session complete!")).toHaveClass(
      "notification",
      "success"
    );
    expect(screen.getByText("No face detected!")).toHaveClass(
      "notification",
      "error"
    );
  });

  test("invokes onDismiss with message id when dismiss button clicked", () => {
    const onDismiss = jest.fn();
    const messages = [{ id: "n-1", type: "warning", text: "Stay alert!" }];
    render(<Notifications messages={messages} onDismiss={onDismiss} />);

    fireEvent.click(
      screen.getByRole("button", { name: /dismiss stay alert!/i })
    );
    expect(onDismiss).toHaveBeenCalledWith("n-1");
  });
});

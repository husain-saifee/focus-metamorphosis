import { act, fireEvent, render, screen } from "@testing-library/react";
import Timer from "../src/components/Timer";

describe("Timer", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("renders default 25:00 display and forwards className", () => {
    const { container } = render(<Timer className="top-right" />);
    expect(screen.getByText("25:00")).toBeInTheDocument();
    expect(container.firstChild).toHaveClass("timer-panel", "top-right");
  });

  test("counts down, supports pause/resume/reset, reports progress, and fires onComplete", () => {
    const onProgressChange = jest.fn();
    const onComplete = jest.fn();

    render(
      <Timer
        initialMinutes={1}
        onProgressChange={onProgressChange}
        onComplete={onComplete}
      />
    );

    expect(screen.getByText("1:00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /start timer/i }));

    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(screen.getByText("0:30")).toBeInTheDocument();
    expect(onProgressChange).toHaveBeenLastCalledWith(0.5);

    fireEvent.click(screen.getByRole("button", { name: /pause timer/i }));
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.getByText("0:30")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /start timer/i }));
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(screen.getByText("0:00")).toBeInTheDocument();
    expect(onProgressChange).toHaveBeenLastCalledWith(1);
    expect(onComplete).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /reset timer/i }));
    expect(screen.getByText("1:00")).toBeInTheDocument();
    expect(onProgressChange).toHaveBeenLastCalledWith(0);
  });

  test("validates inline duration editor and rejects invalid values", () => {
    render(<Timer />);
    fireEvent.click(screen.getByRole("button", { name: /edit duration/i }));

    const input = screen.getByLabelText(/minutes/i);
    fireEvent.change(input, { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(
      screen.getByText(/enter a duration between 1 and 180 minutes/i)
    ).toBeInTheDocument();
    expect(screen.getByText("25:00")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "10" } });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));
    expect(screen.getByText("10:00")).toBeInTheDocument();
  });

  test("supports quick duration presets and Escape to cancel editing", () => {
    render(<Timer />);
    fireEvent.click(screen.getByRole("button", { name: /edit duration/i }));

    fireEvent.click(screen.getByRole("button", { name: "45m" }));
    expect(screen.getByText("45:00")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /edit duration/i }));
    const input = screen.getByLabelText(/minutes/i);
    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByLabelText(/minutes/i)).not.toBeInTheDocument();
    expect(screen.getByText("45:00")).toBeInTheDocument();
  });

  test("clears running interval on unmount without errors", () => {
    const { unmount } = render(<Timer initialMinutes={1} />);
    fireEvent.click(screen.getByRole("button", { name: /start timer/i }));
    const clearSpy = jest.spyOn(global, "clearInterval");
    unmount();
    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});

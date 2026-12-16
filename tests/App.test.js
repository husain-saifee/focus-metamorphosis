import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "../src/App";

jest.mock("@tensorflow/tfjs-backend-webgl", () => ({}));
jest.mock("@tensorflow-models/face-landmarks-detection", () => ({
  SupportedModels: { MediaPipeFaceMesh: "MediaPipeFaceMesh" },
  createDetector: jest.fn(),
}));

describe("App integration", () => {
  const originalMediaDevices = navigator.mediaDevices;

  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: undefined,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: originalMediaDevices,
    });
  });

  test("renders calm sanctuary layout with single progress circle, deterministic quote, and opt-in camera", () => {
    const { container } = render(<App />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByText("FocusMetamorphosis")).toBeInTheDocument();
    expect(screen.getByText(/camera off/i)).toBeInTheDocument();
    expect(container.querySelector(".webcam-feed")).toBeInTheDocument();
    expect(container.querySelector(".timer-panel")).toBeInTheDocument();
    expect(container.querySelector(".tasks-panel")).toBeInTheDocument();
    expect(container.querySelector(".quote")).toBeInTheDocument();
    expect(container.querySelector(".notifications")).toBeInTheDocument();
    expect(container.querySelector(".metamorphosis-circle")).toBeInTheDocument();

    expect(screen.getAllByRole("progressbar")).toHaveLength(1);
    expect(screen.getByText(/Tasks/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Focus on the journey, not the destination\./i)
    ).toBeInTheDocument();
  });

  test("syncs timer countdown with centerpiece metamorphosis circle and notifies on completion", () => {
    render(<App initialMinutes={1} />);

    const progressBar = screen.getByRole("progressbar");
    expect(progressBar).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByAltText("Egg stage")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /start timer/i }));

    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(progressBar).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByAltText("Caterpillar stage")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(progressBar).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByAltText("Butterfly!")).toBeInTheDocument();
    expect(screen.getByText(/focus session complete/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /dismiss .*focus session complete/i })
    );
    expect(
      screen.queryByText(/focus session complete/i)
    ).not.toBeInTheDocument();
  });

  test("surfaces webcam permission denial warnings in Notifications when user enables camera", async () => {
    jest.useRealTimers();
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: {
        getUserMedia: jest
          .fn()
          .mockRejectedValue(new Error("Permission denied")),
      },
    });

    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /enable camera/i }));
    await waitFor(() => {
      expect(
        screen.getByText(/camera permission denied\. enable camera access/i)
      ).toBeInTheDocument();
    });
  });
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import WebcamFeed from "../src/components/WebcamFeed";

jest.mock("@tensorflow/tfjs-backend-webgl", () => ({}));
jest.mock("@tensorflow-models/face-landmarks-detection", () => ({
  SupportedModels: { MediaPipeFaceMesh: "MediaPipeFaceMesh" },
  createDetector: jest.fn(),
}));

describe("WebcamFeed", () => {
  const originalMediaDevices = navigator.mediaDevices;

  afterEach(() => {
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: originalMediaDevices,
    });
    jest.clearAllMocks();
  });

  test("forwards className and gracefully handles missing mediaDevices API", async () => {
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: undefined,
    });

    const { container } = render(<WebcamFeed className="top-left" />);
    expect(container.firstChild).toHaveClass("webcam-feed", "top-left");
    expect(
      await screen.findByText(/camera unavailable/i)
    ).toBeInTheDocument();
  });

  test("handles permission denial cleanly and emits notification", async () => {
    const onNotify = jest.fn();
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: {
        getUserMedia: jest
          .fn()
          .mockRejectedValue(new Error("Permission denied")),
      },
    });

    render(<WebcamFeed onNotify={onNotify} />);
    expect(
      await screen.findByText(/camera permission denied|camera error/i)
    ).toBeInTheDocument();
    expect(onNotify).toHaveBeenCalledWith(
      expect.objectContaining({ type: "warning" })
    );
  });

  test("stops media tracks and disposes detector on unmount", async () => {
    const stopTrack = jest.fn();
    const disposeDetector = jest.fn();
    const fakeStream = { getTracks: () => [{ stop: stopTrack }] };
    const fakeDetector = {
      estimateFaces: jest.fn().mockResolvedValue([]),
      dispose: disposeDetector,
    };

    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: {
        getUserMedia: jest.fn().mockResolvedValue(fakeStream),
      },
    });

    const { unmount } = render(
      <WebcamFeed detectorLoader={() => Promise.resolve(fakeDetector)} />
    );

    await waitFor(() => {
      expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalled();
    });

    unmount();
    expect(stopTrack).toHaveBeenCalled();
    await waitFor(() => {
      expect(disposeDetector).toHaveBeenCalled();
    });
  });

  test("stays idle without requesting webcam when autoStart is false until enabled", async () => {
    const getUserMedia = jest.fn().mockRejectedValue(new Error("Denied"));
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: { getUserMedia },
    });

    render(<WebcamFeed autoStart={false} />);
    expect(screen.getByText(/camera off/i)).toBeInTheDocument();
    expect(getUserMedia).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /enable camera/i }));
    await waitFor(() => expect(getUserMedia).toHaveBeenCalledTimes(1));
  });

  test("does not restart camera when onNotify callback identity changes", async () => {
    const fakeStream = { getTracks: () => [{ stop: jest.fn() }] };
    const fakeDetector = {
      estimateFaces: jest.fn().mockResolvedValue([]),
      dispose: jest.fn(),
    };
    const getUserMedia = jest.fn().mockResolvedValue(fakeStream);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      writable: true,
      value: { getUserMedia },
    });

    const loader = jest.fn().mockResolvedValue(fakeDetector);
    const { rerender } = render(
      <WebcamFeed detectorLoader={loader} onNotify={() => {}} />
    );

    await waitFor(() => expect(loader).toHaveBeenCalledTimes(1));

    rerender(<WebcamFeed detectorLoader={loader} onNotify={() => {}} />);
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(loader).toHaveBeenCalledTimes(1);
  });
});

import { render, screen } from "@testing-library/react";
import App from "../src/App";

test("renders timer and tasks", () => {
  render(<App />);
  expect(screen.getByText(/Tasks/i)).toBeInTheDocument();
  expect(screen.getByText(/"Focus on the journey"/i)).toBeInTheDocument();
});

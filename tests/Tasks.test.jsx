import { fireEvent, render, screen } from "@testing-library/react";
import Tasks from "../src/components/Tasks";

describe("Tasks", () => {
  test("renders initial tasks and forwards className", () => {
    const { container } = render(<Tasks className="bottom-left" />);
    expect(container.firstChild).toHaveClass("tasks-panel", "bottom-left");
    expect(screen.getByText("Review math notes")).toBeInTheDocument();
    expect(screen.getByText("Read history chapter")).toBeInTheDocument();
  });

  test("adds a trimmed task via inline form and ignores blank input", () => {
    render(<Tasks />);
    const input = screen.getByLabelText(/new task/i);
    const addBtn = screen.getByRole("button", { name: /add task/i });

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(addBtn);
    expect(screen.getAllByRole("checkbox")).toHaveLength(2);

    fireEvent.change(input, { target: { value: "  Practice algorithms  " } });
    fireEvent.click(addBtn);
    expect(screen.getByText("Practice algorithms")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  test("toggles done state and removes a task", () => {
    render(<Tasks />);
    const checkbox = screen.getByRole("checkbox", { name: /review math notes/i });
    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(checkbox.closest("li")).toHaveClass("done");

    fireEvent.click(
      screen.getByRole("button", { name: /remove review math notes/i })
    );
    expect(screen.queryByText("Review math notes")).not.toBeInTheDocument();
  });
});

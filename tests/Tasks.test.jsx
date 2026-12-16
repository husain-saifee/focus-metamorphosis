import { fireEvent, render, screen } from "@testing-library/react";
import Tasks from "../src/components/Tasks";

describe("Tasks", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders initial tasks, completion count, and forwards className", () => {
    const { container } = render(<Tasks className="tasks-section" />);
    expect(container.firstChild).toHaveClass("tasks-panel", "tasks-section");
    expect(screen.getByText("0 of 2 done")).toBeInTheDocument();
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
    expect(screen.getByText("0 of 3 done")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  test("toggles done state, removes tasks, and persists across remounts", () => {
    const { unmount } = render(<Tasks />);
    const checkbox = screen.getByRole("checkbox", { name: /review math notes/i });
    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(checkbox.closest("li")).toHaveClass("done");
    expect(screen.getByText("1 of 2 done")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /remove read history chapter/i })
    );
    expect(screen.queryByText("Read history chapter")).not.toBeInTheDocument();

    unmount();
    render(<Tasks />);
    expect(screen.getByText("Review math notes")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /review math notes/i })).toBeChecked();
    expect(screen.queryByText("Read history chapter")).not.toBeInTheDocument();
  });

  test("renders calm empty message when all tasks are removed", () => {
    render(<Tasks />);
    fireEvent.click(
      screen.getByRole("button", { name: /remove review math notes/i })
    );
    fireEvent.click(
      screen.getByRole("button", { name: /remove read history chapter/i })
    );
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
  });
});

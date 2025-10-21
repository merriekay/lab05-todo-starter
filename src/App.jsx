import { useState } from "react";
import "./App.css";

function App() {
  // ===== State Variables =====
  const [tasks, setTasks] = useState([
    { text: "Project 1", completed: false },
    { text: "Laundry", completed: false },
    { text: "Walk Dogs", completed: false },
    { text: "clean room", completed: false },
  ]);
  const [inputValue, setInputValue] = useState("");

  // ===== Functions =====
  const handleAddTask = (e) => {
    e.preventDefault();

    if (inputValue.trim()) {
      // Create new task object with text and completed properties
      setTasks([...tasks, { text: inputValue, completed: false }]);
    }
    setInputValue("");
  };

  const handleDelete = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  const handleToggle = (indexToToggle) => {
    // Use map to create a new array
    // For the task at indexToToggle, flip its completed value
    // For all other tasks, keep them unchanged
    setTasks(
      tasks.map((task, index) =>
        index === indexToToggle ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ===== JSX =====
  return (
    <div className="container">
      <h1>My To Do List</h1>

      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a task..."
          className="task-input"
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggle(index)}
              className="task-checkbox"
            />
            <span
              className={task.completed ? "task-text completed" : "task-text"}
            >
              {task.text}
            </span>
            <button
              className="delete-button"
              onClick={() => handleDelete(index)}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

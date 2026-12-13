import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editInput, setEditInput] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Add Todo
  const addTodo = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: input.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  // Toggle Todo Completion
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todoElement) => {
      if (todoElement.id === id) {
        return {
          ...todoElement,
          completed: !todoElement.completed,
        };
      }

      return todoElement;
    });

    setTodos(updatedTodos);
  };

  // Start Editing Todo
  const startEdit = (todoElement) => {
    setEditingId(todoElement.id);
    setEditInput(todoElement.title);
  };

  // Save Edited Todo
  const saveEdit = (id) => {
    if (!editInput.trim()) return;

    const updatedTodos = todos.map((todoElement) => {
      if (todoElement.id === id) {
        return {
          ...todoElement,
          title: editInput.trim(),
        };
      }

      return todoElement;
    });

    setTodos(updatedTodos);
    setEditingId(null);
    setEditInput("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todoElement) => todoElement.id !== id);

    setTodos(updatedTodos);
    setDeletingId(null);
  };

  return (
    <div className="app-container">
      <div className="todo-container">
        <h1 className="app-title">Todo App</h1>

        <TodoForm input={input} setInput={setInput} addTodo={addTodo} />

        <TodoList
          todos={todos}
          toggleTodo={toggleTodo}
          editingId={editingId}
          startEdit={startEdit}
          saveEdit={saveEdit}
          editInput={editInput}
          setEditInput={setEditInput}
          deleteTodo={deleteTodo}
          deletingId={deletingId}
          setDeletingId={setDeletingId}
        />
      </div>
    </div>
  );
}

export default App;

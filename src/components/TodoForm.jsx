function TodoForm({ input, setInput, addTodo }) {
  return (
    <form className="todo-form" onSubmit={addTodo}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your todo..."
        className="todo-input"
      />

      <button type="submit" className="add-button">
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;

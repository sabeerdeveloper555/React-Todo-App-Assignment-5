function TodoItem({
  todoElement,
  toggleTodo,
  editingId,
  startEdit,
  saveEdit,
  editInput,
  setEditInput,
  deleteTodo,
  deletingId,
  setDeletingId,
}) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todoElement.completed}
        onChange={() => toggleTodo(todoElement.id)}
        className="todo-checkbox"
      />

      {editingId === todoElement.id ? (
        <input
          type="text"
          value={editInput}
          onChange={(e) => setEditInput(e.target.value)}
          className="edit-input"
        />
      ) : (
        <span
          className={`todo-title ${todoElement.completed ? "completed" : ""}`}
        >
          {todoElement.title}
        </span>
      )}

      {editingId === todoElement.id ? (
        <button
          className="button save-button"
          onClick={() => saveEdit(todoElement.id)}
        >
          Save
        </button>
      ) : (
        <button
          className="button edit-button"
          onClick={() => startEdit(todoElement)}
        >
          Edit
        </button>
      )}

      {deletingId === todoElement.id ? (
        <>
          <button
            className="button confirm-button"
            onClick={() => deleteTodo(todoElement.id)}
          >
            Confirm
          </button>

          <button
            className="button cancel-button"
            onClick={() => setDeletingId(null)}
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          className="button delete-button"
          onClick={() => setDeletingId(todoElement.id)}
        >
          Delete
        </button>
      )}
    </li>
  );
}

export default TodoItem;

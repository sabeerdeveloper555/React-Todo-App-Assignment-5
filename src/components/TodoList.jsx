import TodoItem from "./TodoItem";

function TodoList({
  todos,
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
    <ul className="todo-list">
      {todos.length === 0 && (
        <li className="empty-message">No todos yet. Add your first todo!</li>
      )}

      {todos.map((todoElement) => (
        <TodoItem
          key={todoElement.id}
          todoElement={todoElement}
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
      ))}
    </ul>
  );
}

export default TodoList;

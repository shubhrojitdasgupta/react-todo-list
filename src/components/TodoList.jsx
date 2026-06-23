function TodoList({
  todos,
  deleteTodo,
  editId,
  editText,
  setEditText,
  startEdit,
  saveEdit,
}) {
  return (
    <div style={{ marginTop: "20px" }}>
      {todos.length === 0 ? (
        <p>No task available</p>
      ) : (
        <ul style={{ listStyle: "none" }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{ margin: "10px" }}>
              {editId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <button
                    onClick={() => saveEdit(todo.id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  {todo.text}

                  <button
                    onClick={() => startEdit(todo.id, todo.text)}
                    style={{ marginLeft: "10px" }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
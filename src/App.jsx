import React, { useState } from "react";
import { useForm } from "react-hook-form";

function App() {
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (editId !== null) {
      // Update Todo
      const updatedTodos = todos.map((todo) =>
        todo.id === editId
          ? { ...todo, text: data.task }
          : todo
      );

      setTodos(updatedTodos);
      setEditId(null);
    } else {
      // Add Todo
      const newTodo = {
        id: Date.now(),
        text: data.task,
      };

      setTodos([...todos, newTodo]);
    }

    reset();
  };

  const handleDelete = (id) => {
    const filteredTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(filteredTodos);
  };

  const handleEdit = (todo) => {
    setValue("task", todo.text);
    setEditId(todo.id);
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "50px auto",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h1>Todo List App</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Enter your task"
          {...register("task", {
            required: "Task is required",
          })}
          style={{
            padding: "10px",
            width: "70%",
            marginRight: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          {editId !== null ? "Update" : "Add"}
        </button>

        {errors.task && (
          <p style={{ color: "red" }}>
            {errors.task.message}
          </p>
        )}
      </form>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          marginTop: "20px",
        }}
      >
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <span>{todo.text}</span>

            <div>
              <button
                onClick={() => handleEdit(todo)}
                style={{
                  marginRight: "10px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(todo.id)}
                style={{
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
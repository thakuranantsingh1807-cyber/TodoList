import { useState } from "react";
import { FaEdit, FaTrash, FaCheckCircle, FaRegCircle } from "react-icons/fa";
import { motion } from "framer-motion";

function TodoCard({
  todo,
  deleteTodo,
  toggleTodo,
  updateTodo,
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  const save = () => {
    updateTodo(todo.id, value);
    setEditing(false);
  };

  return (
    <motion.div
      className="todo-card"
      layout
    >
      <div className="todo-left">
        <div onClick={() => toggleTodo(todo.id)}>
          {todo.completed ? (
            <FaCheckCircle />
          ) : (
            <FaRegCircle />
          )}
        </div>

        {editing ? (
          <input
            value={value}
            onChange={(e) =>
              setValue(e.target.value)
            }
          />
        ) : (
          <div>
            <h3 className={todo.completed ? "completed" : ""}>
              {todo.text}
            </h3>

            <small>{todo.date}</small>

            <div className={`badge ${todo.priority.toLowerCase()}`}>
              {todo.priority}
            </div>
          </div>
        )}
      </div>

      <div className="actions">
        {editing ? (
          <button onClick={save}>Save</button>
        ) : (
          <button onClick={() => setEditing(true)}>
            <FaEdit />
          </button>
        )}

        <button onClick={() => deleteTodo(todo.id)}>
          <FaTrash />
        </button>
      </div>
    </motion.div>
  );
}

export default TodoCard;
import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addTodo({
      text,
      priority,
      date,
    });

    setText("");
    setDate("");
    setPriority("Medium");
  };

  return (
    <form className="todo-form" onSubmit={submit}>
      <input
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button>
        <FaPlus />
      </button>
    </form>
  );
}

export default TodoInput;
import { useEffect, useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import TodoInput from "./components/TodoInput";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import TodoList from "./components/TodoList";
import Stats from "./components/Stats";
import ProgressBar from "./components/ProgressBar";

import "./styles/App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), completed: false, ...todo }, ...prev]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const updateTodo = (id, text) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text } : todo
      )
    );
  };

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.text
        .toLowerCase()
        .includes(search.toLowerCase());

      if (filter === "active")
        return matchesSearch && !todo.completed;

      if (filter === "completed")
        return matchesSearch && todo.completed;

      return matchesSearch;
    });
  }, [todos, search, filter]);

  return (
    <div className="app">
      <Navbar />

      <div className="container">
        <TodoInput addTodo={addTodo} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterButtons
          filter={filter}
          setFilter={setFilter}
        />

        <ProgressBar todos={todos} />

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
        />

        <Stats todos={todos} />
      </div>
    </div>
  );
}

export default App;
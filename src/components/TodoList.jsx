import TodoCard from "./TodoCard";
import { AnimatePresence } from "framer-motion";

function TodoList(props) {
  if (props.todos.length === 0)
    return (
      <div className="empty">
        <h2>🎉 No Tasks Found</h2>
      </div>
    );

  return (
    <AnimatePresence>
      {props.todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          deleteTodo={props.deleteTodo}
          toggleTodo={props.toggleTodo}
          updateTodo={props.updateTodo}
        />
      ))}
    </AnimatePresence>
  );
}

export default TodoList;
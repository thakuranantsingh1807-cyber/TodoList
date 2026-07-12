function Stats({ todos }) {
  const completed = todos.filter((t) => t.completed).length;

  const pending = todos.length - completed;

  return (
    <div className="stats">
      <div className="card">
        <h2>{todos.length}</h2>
        <p>Total</p>
      </div>

      <div className="card">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>

      <div className="card">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>
    </div>
  );
}
export default Stats;
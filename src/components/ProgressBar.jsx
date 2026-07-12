function ProgressBar({ todos }) {
  const completed = todos.filter((t) => t.completed).length;

  const percentage = todos.length
    ? (completed / todos.length) * 100
    : 0;

  return (
    <div className="progress-card">
      <div className="progress-header">
        <span>Progress</span>
        <span>{Math.round(percentage)}%</span>
      </div>

      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
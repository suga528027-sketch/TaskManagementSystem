function Analytics({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="analytics">
      <h3>📊 Task Analytics</h3>
      <p>Total Tasks: <b>{total}</b></p>
      <p>Completed: <b>{completed}</b></p>
      <p>Pending: <b>{pending}</b></p>
    </div>
  );
}

export default Analytics;

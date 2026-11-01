function Dashboard() {
  return (
    <>
      <div className="dashboard-container">
        <h1>Dashboard Overview</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Projects</h3>
            <p className="stat-number">{totalProjects}</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p className="stat-number">{inProgressCount}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p className="stat-number">{completedCount}</p>
          </div>
        </div>
        <div className="pinned-section">
          <h2>Pinned Projects</h2>
          {}
        </div>
      </div>
    </>
  );
}

export default Dashboard;

import Button from './Button';

const Dashboard = ({ user, onLogout }) => {
  const displayName = user?.email?.split('@')[0] ?? 'User';

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {displayName}!</h1>
        <p>You&apos;re in Nebula Control — your command center</p>
        <Button variant="outline" onClick={onLogout}>
          Sign Out
        </Button>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Control Overview</h2>
          <p>Panels and integrations will appear here as you connect services.</p>
        </div>
        <div className="dashboard-card">
          <h2>Quick Actions</h2>
          <p>Start exploring Nebula Control by adding a new node or integration.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

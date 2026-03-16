const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">Astrid Billing</h2>

      <p className="section">DASHBOARD</p>

      <ul>
        <li className="active">📊 Dashboard</li>
        <li>👥 Online Users</li>
        <li>📶 Data Usage</li>
        <li>🔁 Retention Rate</li>
        <li>📦 Utilization</li>
        <li>💰 Revenue</li>
        <li>✉️ Sent SMS</li>
        <li>📡 Net Data Usage</li>
      </ul>

      <p className="section">USERS</p>

      <ul>
        <li>👤 Active Users</li>
        <li>👥 Users</li>
        <li>📅 Expiry Dates</li>
        <li>🔗 IP Bindings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
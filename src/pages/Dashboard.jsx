import Header from "../componets/Header";
import StatCard from "../componets/StatCard";

const Dashboard = () => {
  return (
    <div className="dashboard">

      <Header />

      <h1>Astrid Billing Dashboard</h1>

      <div className="stats">

        <StatCard
          title="Amount this month"
          value="Ksh 0.00"
          subtitle="Total earned"
        />

        <StatCard
          title="SMS balance"
          value="Ksh 2.00"
          subtitle="Available credits"
        />

        <StatCard
          title="Total clients"
          value="0"
          subtitle="Registered clients"
        />

      </div>

      <div className="chart-box">
        <h3>Payments</h3>
        <p>Chart will appear here</p>
      </div>

    </div>
  );
};

export default Dashboard;
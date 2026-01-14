import { useEffect, useState } from "react";
import { getAdminStats } from "../../services/adminService";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getAdminStats().then(setStats);
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <p>Total Employees: {stats.totalEmployees}</p>
      <p>Today Present: {stats.todayPresent}</p>
      <p>Pending Leaves: {stats.pendingLeaves}</p>
    </div>
  );
}

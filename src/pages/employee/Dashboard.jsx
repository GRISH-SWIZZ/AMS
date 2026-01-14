import { useEffect, useState } from "react";
import { getMyDashboard } from "../../services/attendanceService";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getMyDashboard().then(res => setData(res));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="page">
      <h2>My Dashboard</h2>
      <p>Month %: {data.monthPercent}%</p>
      <p>Week %: {data.weekPercent}%</p>
      <ul>
        {data.days.map(d => (
          <li key={d.date}>{d.date} : {d.percent}%</li>
        ))}
      </ul>
    </div>
  );
}

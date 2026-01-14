import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div style={{ width: 200, background: "#eee", minHeight: "100vh", padding: 10 }}>
      {role === "employee" && (
        <>
          <Link to="/employee/checkin">Check In</Link><br />
          <Link to="/employee/dashboard">Dashboard</Link><br />
          <Link to="/employee/leave">Apply Leave</Link>
        </>
      )}
      {role === "admin" && (
        <>
          <Link to="/admin">Dashboard</Link><br />
          <Link to="/admin/employees">Employees</Link><br />
          <Link to="/admin/locations">Locations</Link><br />
          <Link to="/admin/leaves">Leaves</Link>
        </>
      )}
    </div>
  );
}

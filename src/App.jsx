import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import CheckIn from "./pages/employee/CheckIn";
import Dashboard from "./pages/employee/Dashboard";
import ApplyLeave from "./pages/employee/ApplyLeave";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import Locations from "./pages/admin/Locations";
import Leaves from "./pages/admin/Leaves";

const Protected = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;
  if (role && role !== userRole) return <Navigate to="/" />;

  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Employee Routes */}
        <Route
          path="/employee/checkin"
          element={
            <Protected role="employee">
              <CheckIn />
            </Protected>
          }
        />
        <Route
          path="/employee/dashboard"
          element={
            <Protected role="employee">
              <Dashboard />
            </Protected>
          }
        />
        <Route
          path="/employee/leave"
          element={
            <Protected role="employee">
              <ApplyLeave />
            </Protected>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <Protected role="admin">
              <AdminDashboard />
            </Protected>
          }
        />
        <Route
          path="/admin/employees"
          element={
            <Protected role="admin">
              <Employees />
            </Protected>
          }
        />
        <Route
          path="/admin/locations"
          element={
            <Protected role="admin">
              <Locations />
            </Protected>
          }
        />
        <Route
          path="/admin/leaves"
          element={
            <Protected role="admin">
              <Leaves />
            </Protected>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

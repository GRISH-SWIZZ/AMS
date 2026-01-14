import { useState } from "react";
import { login } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("employee");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();

  if (role === "employee" && id === "emp1" && password === "1234") {
    localStorage.setItem("token", "dummy-token");
    localStorage.setItem("role", "employee");
    navigate("/employee/checkin");
  } 
  else if (role === "admin" && id === "admin" && password === "1234") {
    localStorage.setItem("token", "dummy-token");
    localStorage.setItem("role", "admin");
    navigate("/admin");
  } 
  else {
    alert("Wrong ID or Password");
  }
};


  return (
    <div className="auth-container">
      <h2>Attendance System</h2>

      <div className="role-switch">
        <button onClick={() => setRole("employee")}>Employee</button>
        <button onClick={() => setRole("admin")}>Admin</button>
      </div>

      <form onSubmit={handleLogin}>
        <input placeholder="ID" value={id} onChange={e => setId(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button>Login</button>
      </form>
    </div>
  );
}

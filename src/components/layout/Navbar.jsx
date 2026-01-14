import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  const logout = () => {
    localStorage.clear();
    nav("/");
  };

  return (
    <div style={{ padding: 10, background: "#1e88e5", color: "white" }}>
      <span>AMS</span>
      <button style={{ float: "right" }} onClick={logout}>Logout</button>
    </div>
  );
}

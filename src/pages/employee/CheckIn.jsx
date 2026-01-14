import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { OFFICE, getDistance } from "../../utils/locationUtils";

export default function CheckIn() {
  const [time, setTime] = useState(new Date());
  const [status, setStatus] = useState("Not Checked In");
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleCheckIn = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLat = pos.coords.latitude;
        const userLng = pos.coords.longitude;

        const distance = getDistance(
          userLat,
          userLng,
          OFFICE.lat,
          OFFICE.lng
        );

        if (distance <= OFFICE.radius) {
          setStatus("Checked In");
          alert("Check-in success");
        } else {
          alert("Outside premises");
        }
      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  return (
    <div className="page">
      <h2>Check In</h2>
      <p>Time: {time.toLocaleTimeString()}</p>
      <p>Status: {status}</p>

      <button onClick={handleCheckIn}>Check In</button>

      <div className="actions">
        <button onClick={() => navigate("/employee/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/employee/leave")}>Apply Leave</button>
      </div>
    </div>
  );
}

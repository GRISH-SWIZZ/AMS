import { useEffect, useState } from "react";
import { getLocations } from "../../services/adminService";

export default function Locations() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getLocations().then(setList);
  }, []);

  return (
    <div className="page">
      <h2>Locations</h2>
      <ul>
        {list.map(l => (
          <li key={l.id}>{l.name} - {l.radius}m</li>
        ))}
      </ul>
    </div>
  );
}

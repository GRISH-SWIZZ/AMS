import { useEffect, useState } from "react";
import { getEmployees } from "../../services/adminService";

export default function Employees() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getEmployees().then(setList);
  }, []);

  return (
    <div className="page">
      <h2>Employees</h2>
      <ul>
        {list.map(e => (
          <li key={e.id}>{e.name} - {e.id}</li>
        ))}
      </ul>
    </div>
  );
}

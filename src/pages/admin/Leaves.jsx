import { useEffect, useState } from "react";
import { getLeaves, approveLeave } from "../../services/adminService";

export default function Leaves() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getLeaves().then(setList);
  }, []);

  const approve = async (id) => {
    await approveLeave(id);
    setList(list.filter(l => l.id !== id));
  };

  return (
    <div className="page">
      <h2>Leave Requests</h2>
      {list.map(l => (
        <div key={l.id}>
          {l.employeeId} - {l.date} - {l.type}
          <button onClick={() => approve(l.id)}>Approve</button>
        </div>
      ))}
    </div>
  );
}

import { useState } from "react";
import { applyLeave } from "../../services/leaveService";

export default function ApplyLeave() {
  const [date, setDate] = useState("");
  const [type, setType] = useState("paid");
  const [reason, setReason] = useState("");

  const submit = async () => {
    await applyLeave({ date, type, reason });
    alert("Leave applied");
    setDate(""); setReason("");
  };

  return (
    <div className="page">
      <h2>Apply Leave</h2>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="paid">Paid</option>
        <option value="unpaid">Unpaid</option>
        <option value="sick">Sick</option>
      </select>
      <textarea placeholder="Reason" value={reason} onChange={e => setReason(e.target.value)} />
      <button onClick={submit}>Apply</button>
    </div>
  );
}

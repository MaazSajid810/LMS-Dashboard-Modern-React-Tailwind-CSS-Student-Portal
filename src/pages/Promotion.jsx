import { useState } from "react";
export default function Promotion(){
  const [semester, setSemester] = useState(1);
  const [message, setMessage] = useState("");

  const promote = () => {
    setSemester(s => s+1);
    setMessage("Promoted successfully");
    setTimeout(()=> setMessage(""), 3000);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Promotion</h2>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div className="mb-3">Current Semester: <strong>{semester}</strong></div>
        <button onClick={promote} className="btn-hero bg-brand">Promote to next semester</button>
        {message && <div className="mt-3 text-green-600">{message}</div>}
      </div>
    </div>
  );
}

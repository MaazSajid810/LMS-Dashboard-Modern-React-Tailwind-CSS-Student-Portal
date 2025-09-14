import { useEffect, useState } from "react";

export default function Attendance(){
  const [data,setData] = useState([]);

  useEffect(()=> {
    // demo: later fetch /api/attendance/me
    setData([
      { course: "CS101", total: 20, present: 18 },
      { course: "CYB201", total: 20, present: 15 }
    ]);
  },[]);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Attendance</h2>
      <div className="space-y-3">
        {data.map((d)=>(
          <div key={d.course} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-bold">{d.course}</div>
              <div className="text-sm text-gray-500">{d.present}/{d.total} present</div>
            </div>
            <div>
              <div className="text-sm">Attendance %</div>
              <div className="text-xl font-semibold">{Math.round((d.present/d.total)*100)}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

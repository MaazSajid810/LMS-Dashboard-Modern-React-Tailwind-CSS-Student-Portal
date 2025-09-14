import { useState, useEffect } from "react";

export default function Fees(){
  const [vouchers, setVouchers] = useState([]);
  useEffect(()=> {
    setVouchers([
      { id:1, amount: 5000, due: "2025-10-01", paid:false },
      { id:2, amount: 3000, due: "2025-12-01", paid:true }
    ]);
  },[]);

  const pay = (id) => {
    setVouchers(v => v.map(x => x.id===id ? {...x, paid:true} : x));
    alert("Payment simulated.");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Fee Vouchers</h2>
      <div className="space-y-3">
        {vouchers.map(v=>(
          <div key={v.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">Rs {v.amount}</div>
              <div className="text-sm text-gray-500">Due: {v.due}</div>
            </div>
            <div>
              {v.paid ? <span className="text-green-600 font-semibold">Paid</span> : <button onClick={()=>pay(v.id)} className="btn-hero bg-brand">Pay</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

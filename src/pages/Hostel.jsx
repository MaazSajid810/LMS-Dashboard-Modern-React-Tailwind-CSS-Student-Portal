import { useState } from "react";

export default function Hostel(){
  const [hostel,setHostel] = useState({
    buildingNo: "A",
    roomNo: "204",
    messVoucherAmount: 4000,
    rent: 2500
  });

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Hostel</h2>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div><strong>Building:</strong> {hostel.buildingNo}</div>
        <div><strong>Room:</strong> {hostel.roomNo}</div>
        <div><strong>Mess Voucher:</strong> Rs {hostel.messVoucherAmount}</div>
        <div><strong>Rent:</strong> Rs {hostel.rent}</div>
      </div>
    </div>
  );
}

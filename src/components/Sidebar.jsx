import { Link } from "react-router-dom";

export default function Sidebar(){
  return (
    <aside className="bg-white w-64 p-4 hidden md:block border-r">
      <div className="mb-6">
        <h3 className="font-semibold">Student Menu</h3>
        <p className="text-xs text-gray-500">Heroes Portal</p>
      </div>
      <nav className="space-y-2">
        <Link to="/dashboard" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
        <Link to="/courses" className="block px-3 py-2 rounded hover:bg-gray-100">Courses</Link>
        <Link to="/attendance" className="block px-3 py-2 rounded hover:bg-gray-100">Attendance</Link>
        <Link to="/fees" className="block px-3 py-2 rounded hover:bg-gray-100">Fees</Link>
        <Link to="/promotion" className="block px-3 py-2 rounded hover:bg-gray-100">Promotion</Link>
        <Link to="/hostel" className="block px-3 py-2 rounded hover:bg-gray-100">Hostel</Link>
        <Link to="/library" className="block px-3 py-2 rounded hover:bg-gray-100">Library</Link>
        <Link to="/results" className="block px-3 py-2 rounded hover:bg-gray-100">Results</Link>
        <Link to="/transcript" className="block px-3 py-2 rounded hover:bg-gray-100">Transcript</Link>
      </nav>
    </aside>
  );
}

import { Link, useNavigate } from "react-router-dom";
import AnimatedLogo from "./AnimatedLogo";

export default function Navbar(){
  const nav = useNavigate();
  const logged = !!localStorage.getItem("heroes_token");

  const logout = () => {
    localStorage.removeItem("heroes_token");
    nav("/");
  };

  return (
    <nav className="bg-white shadow z-20 sticky top-0">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AnimatedLogo />
          <div>
            <div className="text-lg font-semibold">Heroes</div>
            <div className="text-xs text-gray-500">Institute Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/courses" className="text-gray-700 hover:text-brand">Courses</Link>
          <Link to="/dashboard" className="text-gray-700 hover:text-brand">Dashboard</Link>
          { logged ? <button className="text-sm text-red-500" onClick={logout}>Logout</button> : <Link to="/" className="text-sm text-blue-600">Login</Link> }
        </div>
      </div>
    </nav>
  );
}

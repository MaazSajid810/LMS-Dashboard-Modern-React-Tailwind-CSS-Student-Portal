import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo: save token locally; replace with real API call
    if (!email || !password) return alert("Enter credentials");
    localStorage.setItem("heroes_token", "demo-token");
    localStorage.setItem("heroes_user", JSON.stringify({ name: "Ali Student", email }));
    nav("/dashboard");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center hero-banner">
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="max-w-4xl w-full mx-4 rounded-lg shadow-lg overflow-hidden grid md:grid-cols-2">
        {/* left demo art */}
        <div className="p-8 bg-gradient-to-br from-blue-600 to-teal-400 text-white flex flex-col justify-center gap-4">
          <h2 className="text-3xl font-bold">Welcome to <span className="text-yellow-300">Heroes</span></h2>
          <p className="opacity-90">A modern learning portal for CyberSecurity, AI, and Computer Science courses. Sign in to access your dashboard, download results and roll slips, view attendance and manage library books.</p>
          <div className="mt-4 flex gap-3">
            <div className="p-3 card-glass rounded-md">Cybersecurity</div>
            <div className="p-3 card-glass rounded-md">AI</div>
            <div className="p-3 card-glass rounded-md">Comp Sci</div>
          </div>
        </div>

        {/* right form */}
        <div className="p-8 bg-white">
          <h3 className="text-2xl font-semibold mb-4">Student Login</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded" />
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full p-3 border rounded" />
            <button type="submit" className="btn-hero bg-brand w-full">Login</button>
            <div className="text-center text-sm">
              No account? <Link to="/signup" className="text-blue-600">Create one</Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

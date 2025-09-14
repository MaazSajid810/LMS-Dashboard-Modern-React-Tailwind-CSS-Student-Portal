import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Signup(){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if(!name||!email||!pass) return alert("Complete fields");
    // demo: pretend signup success and set token
    localStorage.setItem("heroes_token","demo-token");
    localStorage.setItem("heroes_user", JSON.stringify({ name, email }));
    nav("/dashboard");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
      <motion.div initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.5}} className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Create Student Account</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full p-3 border rounded" />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded" />
          <input value={pass} onChange={e=>setPass(e.target.value)} type="password" placeholder="Password" className="w-full p-3 border rounded" />
          <button className="btn-hero bg-brand w-full">Sign up</button>
        </form>
      </motion.div>
    </div>
  );
}

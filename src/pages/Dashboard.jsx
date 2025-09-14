import { motion } from "framer-motion";

export default function Dashboard(){
  const user = JSON.parse(localStorage.getItem("heroes_user") || "{}");
  const cards = [
    { title: "Courses", desc: "See enrolled courses", link: "/courses" },
    { title: "Attendance", desc: "View attendance per course", link: "/attendance" },
    { title: "Fees", desc: "Fee vouchers & payment", link: "/fees" },
    { title: "Library", desc: "Borrow & manage books", link: "/library" },
    { title: "Hostel", desc: "Hostel & mess details", link: "/hostel" },
    { title: "Promotion", desc: "Promote to next semester", link: "/promotion" }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Welcome back, <span className="text-brand">{user.name || "Student"}</span></h1>
        <p className="text-gray-600">Quick access to your important sections</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <motion.div key={c.title} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: i*0.06}} className="p-4 bg-white rounded shadow flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-500">{c.desc}</p>
            </div>
            <div className="mt-4">
              <a href={c.link} className="inline-block btn-hero bg-primary">Open</a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

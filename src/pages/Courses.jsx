import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // demo data; later call backend /api/courses
    setCourses([
      { id:1, code:"CS101", title:"Intro to Comp Sci", credits:3, teacher:"Dr. Ali" },
      { id:2, code:"CYB201", title:"Cyber Security", credits:4, teacher:"Ms. Sana" },
      { id:3, code:"AI301", title:"AI Fundamentals", credits:4, teacher:"Prof. Omar" },
    ]);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Courses</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c,i)=>(
          <motion.div key={c.id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:i*0.05}} className="bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">{c.title}</div>
                <div className="text-sm text-gray-500">{c.code} • {c.credits} credits</div>
              </div>
              <div className="text-sm text-gray-600">Instructor<br/><strong>{c.teacher}</strong></div>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn-hero bg-brand">Attendance</button>
              <button className="btn-hero bg-primary">Marks</button>
              <button className="btn-hero bg-gray-500">Syllabus</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

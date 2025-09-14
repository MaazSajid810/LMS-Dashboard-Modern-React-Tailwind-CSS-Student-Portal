import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";
import Promotion from "./pages/Promotion";
import Hostel from "./pages/Hostel";
import Library from "./pages/Library";
import Transcript from "./pages/Transcript";
import Results from "./pages/Results";
import ProtectedRoute from "./components/ProtectedRoute";

// ...rest of your App component code...

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected pages (demo uses localStorage token flag) */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><Courses/></ProtectedRoute>} />
            <Route path="/attendance" element={<ProtectedRoute><Attendance/></ProtectedRoute>} />
            <Route path="/fees" element={<ProtectedRoute><Fees/></ProtectedRoute>} />
            <Route path="/promotion" element={<ProtectedRoute><Promotion/></ProtectedRoute>} />
            <Route path="/hostel" element={<ProtectedRoute><Hostel/></ProtectedRoute>} />
            <Route path="/library" element={<ProtectedRoute><Library/></ProtectedRoute>} />
            <Route path="/transcript" element={<ProtectedRoute><Transcript/></ProtectedRoute>} />
            <Route path="/results" element={<ProtectedRoute><Results/></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

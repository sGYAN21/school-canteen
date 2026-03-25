import { Routes, Route, Link } from "react-router-dom";
import { Coffee, Users } from "lucide-react";
import Navbar from "./components/layout/Navbar";
import Snacks from "./pages/Snacks";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-8">
        <Routes>
          <Route path="/" element={<Snacks />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
import { Link, useLocation } from "react-router-dom";
import { Coffee, Users } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Coffee size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Edzy Canteen
            </span>
          </div>
          
          <div className="flex space-x-1 sm:space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-md font-medium transition-colors ${
                isActive("/") 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Coffee size={18} />
              <span className="hidden sm:block">Snacks</span>
            </Link>
            <Link
              to="/students"
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-md font-medium transition-colors ${
                isActive("/students") 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Users size={18} />
              <span className="hidden sm:block">Students</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

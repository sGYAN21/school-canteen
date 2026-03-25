import { Link } from "react-router-dom";
import { ChevronRight, CreditCard, User, Hash } from "lucide-react";

export default function StudentListItem({ student }) {
  return (
    <Link to={`/students/${student.id}`} className="block">
      <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 bg-gradient-to-tr from-white to-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
        <div className="flex items-center space-x-5">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center font-bold text-2xl shadow-inner border border-blue-200">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-blue-700 transition-colors">{student.name}</h3>
            <div className="flex items-center text-sm font-medium text-gray-500 mt-2 space-x-4">
              <span className="flex items-center px-2 py-1 bg-gray-100 rounded-md">
                <Hash size={14} className="mr-1.5 text-gray-400"/> {student.referralCode}
              </span>
              <span className="flex items-center px-2 py-1 bg-green-50 text-green-700 rounded-md border border-green-100">
                <CreditCard size={14} className="mr-1.5"/> ₹{student.totalSpent}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center h-10 w-10 bg-white border border-gray-200 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shadow-sm">
          <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

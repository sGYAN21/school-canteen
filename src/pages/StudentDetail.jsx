import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

import Button from "../components/ui/Button";
import OrderModal from "../components/OrderModal";
import { ArrowLeft, UserCircle, CreditCard, ShoppingBag, Clock, ReceiptText } from "lucide-react";

export default function StudentDetail() {
  const { id } = useParams();
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const { data: student, isLoading, isError } = useQuery({
    queryKey: ["student", id],
    queryFn: () => api.getStudentById(id),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center flex-col items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600 mb-4"></div>
        <p className="text-gray-500 font-medium">Loading student records...</p>
      </div>
    );
  }

  if (isError || !student) {
    return (
      <div className="text-center py-20 flex flex-col items-center">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex justify-center items-center mb-6">
          <UserCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Student not found</h2>
        <p className="text-gray-500 mb-8 max-w-sm">The student record you are looking for doesn't exist or there was an error loading it.</p>
        <Link to="/students">
          <Button variant="secondary" className="font-bold px-6">Back to Directory</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-in fade-in duration-500">
      <Link to="/students" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-6 transition-colors font-medium hover:-translate-x-1 duration-200">
        <ArrowLeft size={18} className="mr-2" />
        Back to Students Directory
      </Link>

      <div className="bg-white rounded-[2rem] border border-gray-200 shadow-sm p-8 sm:p-10 mb-10 flex flex-col sm:flex-row items-center sm:items-start sm:justify-between gap-6 relative overflow-hidden">
        {/* Decorative background element background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-bl-[8rem] -z-10 opacity-50"></div>
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-5 sm:space-y-0 sm:space-x-8 z-10 w-full md:w-auto">
          <div className="h-28 w-28 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-5xl shadow-xl border-4 border-white shrink-0">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="mt-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">{student.name}</h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">
              <span className="inline-flex items-center px-4 py-1.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold border border-gray-200 shadow-sm">
                <UserCircle size={16} className="mr-2 text-gray-400" /> ID: {student.referralCode}
              </span>
              <span className="inline-flex items-center px-4 py-1.5 bg-green-50 text-green-700 rounded-xl text-sm font-bold border border-green-200 shadow-sm">
                <CreditCard size={16} className="mr-2 text-green-500" /> Total Spent: ₹{student.totalSpent}
              </span>
            </div>
          </div>
        </div>
        <Button variant="primary" onClick={() => setOrderModalOpen(true)} className="w-full sm:w-auto mt-6 sm:mt-4 py-3 px-8 font-bold shadow-md z-10 hover:-translate-y-0.5 transition-transform text-lg">
          Place Quick Order
        </Button>
      </div>

      <div>
        <div className="flex items-center space-x-3 mb-6 px-2">
          <ReceiptText className="text-gray-400" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
        </div>
        
        {student.orders && student.orders.length > 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden border-t-4 border-t-indigo-100">
            <ul className="divide-y divide-gray-100">
              {student.orders.map((order) => (
                <li key={order.id} className="p-5 sm:p-6 hover:bg-gray-50/80 transition-colors group">
                  <div className="flex justify-between items-center sm:hidden mb-4 bg-gray-50 p-2 rounded-lg">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">#{order.id.split('-')[0]}</span>
                    <span className="text-xs text-gray-500 font-bold flex items-center">
                      <Clock size={12} className="mr-1.5"/> {new Date(order.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex flex-row items-center justify-between">
                    <div className="flex items-center space-x-5">
                      <div className="h-12 w-12 sm:h-14 sm:w-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center border border-orange-100 shadow-sm group-hover:scale-105 transition-transform">
                        <ShoppingBag size={24} />
                      </div>
                      <div>
                        <p className="text-base sm:text-lg font-bold text-gray-900">{order.snackName}</p>
                        <p className="text-sm text-gray-500 font-medium mt-1 bg-gray-100 inline-block px-2 py-0.5 rounded-md">Qty: {order.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right flex flex-col justify-center">
                      <p className="text-lg sm:text-2xl font-black text-gray-900 bg-green-50 px-3 py-1 rounded-lg text-green-700 inline-block self-end">₹{order.payableAmount}</p>
                      <p className="hidden sm:flex items-center justify-end text-sm text-gray-400 font-medium mt-3 bg-gray-50 px-2 py-1 rounded-md">
                        <Clock size={14} className="mr-1.5 text-gray-400" />
                        {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300 text-gray-500 font-medium shadow-sm">
            <div className="mx-auto w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100 shadow-inner">
              <ReceiptText size={32} className="text-gray-300" />
            </div>
            <p className="text-lg">No orders placed yet.</p>
            <p className="text-sm mt-1 text-gray-400">Place an order to see it appear here!</p>
          </div>
        )}
      </div>

      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        defaultStudentId={id}
      />
    </div>
  );
}

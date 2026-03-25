import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

import SnackCard from "../components/SnackCard";
import OrderModal from "../components/OrderModal";
import { Store } from "lucide-react";

export default function Snacks() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedSnack, setSelectedSnack] = useState(null);

  const { data: snacks, isLoading, isError } = useQuery({
    queryKey: ["snacks"],
    queryFn: api.getSnacks,
  });

  const handleOrder = (snackId) => {
    setSelectedSnack(snackId);
    setOrderModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center flex-col items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mb-4"></div>
        <p className="text-gray-500 font-medium">Loading tasty treats...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center bg-red-50 text-red-600 mt-10 p-6 rounded-2xl max-w-lg mx-auto border border-red-100">
        <h2 className="text-lg font-bold">Failed to load snacks</h2>
        <p className="mt-2 text-sm">Please try refreshing the page or check your connection.</p>
      </div>
    );
  }

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-3 bg-blue-100 rounded-2xl text-blue-600 shadow-inner">
          <Store size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Canteen Menu</h1>
          <p className="text-gray-500 mt-1 font-medium">Browse and order your favorite snacks perfectly prepared.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {snacks?.map((snack) => (
          <SnackCard key={snack.id} snack={snack} onOrder={handleOrder} />
        ))}
        {snacks?.length === 0 && (
          <div className="col-span-full text-center py-16 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300 font-medium text-lg">
            No snacks available at the moment! 🌮
          </div>
        )}
      </div>

      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        defaultSnackId={selectedSnack}
      />
    </div>
  );
}

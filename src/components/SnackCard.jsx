import { PackageOpen } from "lucide-react";
import Button from "./ui/Button";

export default function SnackCard({ snack, onOrder }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 p-5 flex flex-col h-full hover:-translate-y-1">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">{snack.name}</h3>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-100 text-green-800 shadow-sm">
            ₹{snack.price}
          </span>
        </div>
        <div className="flex items-center text-sm font-medium text-gray-500 mb-5 mt-3 bg-gray-50 p-2 rounded-lg inline-flex">
          <PackageOpen size={16} className="mr-2 text-blue-500" />
          <span>{snack.ordersCount} orders placed</span>
        </div>
      </div>
      <Button variant="primary" className="w-full py-2.5 font-bold shadow-sm" onClick={() => onOrder(snack.id)}>
        Order Now
      </Button>
    </div>
  );
}

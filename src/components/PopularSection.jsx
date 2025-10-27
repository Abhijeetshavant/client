import React from "react";
import { Smartphone, Car, Tv, Wallet } from "lucide-react";

const PopularSection = () => {
  const popularServices = [
    { icon: <Smartphone />, label: "Mobile Recharge" },
    { icon: <Car />, label: "Fast-Tag Recharge" },
    { icon: <Tv />, label: "DTH" },
    { icon: <Wallet />, label: "Loan Payment" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">Popular Services</h3>
      <div className="grid grid-cols-4 gap-4 text-blue-600 text-center">
        {popularServices.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularSection;

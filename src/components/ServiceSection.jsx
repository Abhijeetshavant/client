import React from "react";
import { User, Banknote, RefreshCcw, Building } from "lucide-react";

const ServiceSection = () => {
  const services = [
    { icon: <User />, label: "Pay to Contact" },
    { icon: <Banknote />, label: "To Bank/UPI ID" },
    { icon: <RefreshCcw />, label: "Self Account" },
    { icon: <Building />, label: "Check Balance" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">Money Transfers</h3>
      <div className="grid grid-cols-4 gap-4 text-blue-600 text-center">
        {services.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;

import React from "react";
import {
  Home,
  Droplet,
  Zap,
  Flame,
  Phone,
  Wifi,
  CreditCard,
  Factory,
} from "lucide-react";

const UtilitiesSection = () => {
  const utilities = [
    { icon: <Home />, label: "Rent" },
    { icon: <Droplet />, label: "Water" },
    { icon: <Zap />, label: "Electricity" },
    { icon: <Flame />, label: "Cylinder" },
    { icon: <Phone />, label: "Postpaid" },
    { icon: <Wifi />, label: "Broadband" },
    { icon: <CreditCard />, label: "Credit Card" },
    { icon: <Factory />, label: "Piped Gas" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">Utilities</h3>
      <div className="grid grid-cols-4 gap-4 text-blue-600 text-center">
        {utilities.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UtilitiesSection;

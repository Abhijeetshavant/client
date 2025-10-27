import React from "react";
import {
  Users,
  Building2,
  Hospital,
  CarFront,
  Home,
  CreditCard,
  GraduationCap,
  Zap,
} from "lucide-react";

const MoreServicesSection = () => {
  const moreServices = [
    { icon: <Users />, label: "Clubs & Association" },
    { icon: <Building2 />, label: "Apartments" },
    { icon: <Hospital />, label: "Hospitals" },
    { icon: <CarFront />, label: "Buy Fastag" },
    { icon: <Home />, label: "Rental" },
    { icon: <CreditCard />, label: "NCMC Recharge" }, // changed icon here
    { icon: <GraduationCap />, label: "Education Fees" },
    { icon: <Zap />, label: "Prepaid Meter" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">More Services</h3>
      <div className="grid grid-cols-4 gap-4 text-blue-600 text-center">
        {moreServices.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoreServicesSection;

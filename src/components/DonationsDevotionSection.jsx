import React from "react";
import { HandHeart, Heart, Building2, UtensilsCrossed } from "lucide-react";

const DonationsDevotionSection = () => {
  const donations = [
    { icon: <HandHeart />, label: "Donate" },
    { icon: <Heart />, label: "Devotion" },
    { icon: <Building2 />, label: "Ram Mandir" },
    { icon: <UtensilsCrossed />, label: "Donate Meal" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">Donations & Devotion</h3>
      <div className="grid grid-cols-4 gap-4 text-blue-600 text-center">
        {donations.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationsDevotionSection;

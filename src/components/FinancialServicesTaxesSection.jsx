import React from "react";
import {
  ShieldCheck,
  Landmark,
  RefreshCcw,
  PiggyBank,
  Wallet,
} from "lucide-react";

const FinancialServicesTaxesSection = () => {
  const financialServices = [
    { icon: <ShieldCheck />, label: "LIC / Insurance" },
    { icon: <Landmark />, label: "Municipal Tax & Services" },
    { icon: <RefreshCcw />, label: "Recurring Deposit" },
    { icon: <PiggyBank />, label: "NPS" },
    { icon: <Wallet />, label: "Loan Repayment" },
  ];

  return (
    <div className="bg-blue-200 rounded-lg shadow-md p-5 mt-4 mx-2">
      <h3 className="font-semibold text-gray-700 mb-3">
        Financial Services & Taxes
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 text-blue-600 text-center">
        {financialServices.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-1">{item.icon}</div>
            <p className="text-xs font-medium">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialServicesTaxesSection;

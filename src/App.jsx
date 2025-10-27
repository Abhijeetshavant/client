import React from "react";
import Navbar from "./components/Navbar";
import ScanSection from "./components/ScanSection";
import ServiceSection from "./components/ServiceSection";
import BottomBar from "./components/BottomBar";
import PopularSection from "./components/PopularSection";
import UtilitiesSection from "./components/UtilitiesSection";
import FinancialServicesTaxesSection from "./components/FinancialServicesTaxesSection";
import MoreServicesSection from "./components/MoreServicesSection";
import DonationsDevotionSection from "./components/DonationsDevotionSection";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <ScanSection />
      <ServiceSection />
      <PopularSection />
      <UtilitiesSection />
      <FinancialServicesTaxesSection />
      <DonationsDevotionSection />
      <MoreServicesSection />
      <BottomBar />
    </div>
  );
};

export default App;

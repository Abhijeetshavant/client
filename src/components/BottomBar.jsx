import React from "react";
import { Home, ArrowRightLeft, ScanQrCode } from "lucide-react";

const BottomBar = () => {
  return (
    <>
      {/* Add a spacer div to prevent content from hiding behind the footer */}
      <div className="pb-24"></div>

      <footer className="fixed bottom-0 left-0 right-0 bg-blue-500 text-white py-3 shadow-lg z-50">
        <div className="flex justify-around items-center text-base font-medium">
          <div className="flex flex-col items-center hover:text-blue-200 transition">
            <Home className="w-7 h-7 mb-1" />
            <span>Home</span>
          </div>

          <div className="relative -top-5">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-4 border-blue-500 cursor-pointer hover:scale-105 transition">
              <ScanQrCode className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="flex flex-col items-center hover:text-blue-200 transition">
            <ArrowRightLeft className="w-7 h-7 mb-1" />
            <span>History</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default BottomBar;

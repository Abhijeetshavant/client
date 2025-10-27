import React from "react";
import { Search, Wallet, BellRing } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-3">
      <div className="flex items-center gap-3">
        <img
          src="https://img.freepik.com/premium-vector/profile-adolescent-young-man_684058-2187.jpg"
          alt="profile"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <p className="text-sm">Location</p>
          <p className="text-xs opacity-90">B-297 New Ashok Nagar</p>
        </div>
      </div>

      <div className="flex gap-5">
        <Search className="w-6 h-6 cursor-pointer" />
        <Wallet className="w-6 h-6 cursor-pointer" />
        <BellRing className="w-6 h-6 cursor-pointer" />
      </div>
    </div>
  );
};

export default Navbar;

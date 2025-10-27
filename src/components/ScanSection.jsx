// import React from "react";
// import { ScanQrCode } from "lucide-react";

// const ScanSection = () => {
//   return (
//     <div className="bg-gradient-to-b from-blue-700 to-blue-500 text-center py-10 text-white rounded-b-3xl">
//       <div className="border-4 border-orange-400 w-60 h-60 mx-auto rounded-3xl flex flex-col justify-center items-center overflow-hidden ">
//         <ScanQrCode class="w-full h-full object-cover" />

//         <p className="text-2xl font-semibold mb-2">Quick Scan</p>
//         <p className="text-lg">To Pay</p>
//       </div>
//     </div>
//   );
// };

// export default ScanSection;

import React from "react";
import { ScanQrCode } from "lucide-react";

const ScanSection = () => {
  return (
    <div className="bg-gradient-to-b from-blue-700 to-blue-500 text-center py-10 text-white rounded-b-3xl">
      <div className="relative border-4 border-orange-400 w-60 h-60 mx-auto rounded-3xl overflow-hidden bg-blue-700 flex justify-center items-center">
        {/* Background Icon */}
        <ScanQrCode className="absolute w-40 h-40 text-blue-400 opacity-30" />

        {/* Text over Icon */}
        <div className="relative z-10">
          <p className="text-2xl font-semibold mb-2">Quick Scan</p>
          <p className="text-lg">To Pay</p>
        </div>
      </div>
    </div>
  );
};

export default ScanSection;

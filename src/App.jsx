import React from "react";
import Tabs from "./components/Tabs";
import Gallery from "./components/Gallery";

export default function App() {
  return (
    <div className="min-h-screen flex items-start justify-center p-4 sm:p-8 lg:p-12 bg-gradient-to-b from-[#0f1115] to-[#0b0c0e]">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 lg:gap-8">
        
        {/* Left panel (hidden on mobile) */}
        <div className="hidden lg:block lg:w-1/2">
          <div className="card-glass rounded-[18px] p-6 sm:p-8 border border-[rgba(255,255,255,0.03)] h-full">
            {/* You can add content here */}
          </div>
        </div>

        {/* Right panel */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 sm:gap-8">
          <Tabs />
          <Gallery />
        </div>

      </div>
    </div>
  );
}


import React from "react";
import Tabs from "./components/Tabs";
import Gallery from "./components/Gallery";

export default function App() {
  return (
    <div className="min-h-screen flex items-start justify-center p-8 lg:p-12 bg-gradient-to-b from-[#0f1115] to-[#0b0c0e]">
      <div className="max-w-6xl w-full flex gap-8">
    
        <div className="hidden lg:block w-1/2">
          <div className="card-glass rounded-[18px] p-8 border border-[rgba(255,255,255,0.03)] h-full">
          </div>
        </div>


        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          <Tabs />
          <Gallery />
        </div>
      </div>
    </div>
  );
}

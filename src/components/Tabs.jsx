import React, { useState } from "react";
import AboutMe from "./AboutMe";
import Experiences from "./Experiences";
import Recommended from "./Recommended";

export default function Tabs() {
  const [active, setActive] = useState("about");
  const tabs = [
    { id: "about", label: "About Me" },
    { id: "exp", label: "Experiences" },
    { id: "rec", label: "Recommended" }
  ];

  return (
    <div className="rounded-[18px] p-4 sm:p-6 md:p-8 bg-gradient-to-br from-[#1d2127] to-[#101215] shadow-[0_4px_20px_rgba(0,0,0,0.7)] border border-[rgba(255,255,255,0.06)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="w-6 h-6 rounded-full border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-gray-400 text-sm">
          ?
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active === t.id
                    ? "bg-gradient-to-b from-[#2c3139] to-[#181a1d] shadow-[0_4px_10px_rgba(0,0,0,0.6)] text-white border border-[rgba(255,255,255,0.06)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="rounded-[12px] p-4 sm:p-6 text-gray-300 leading-6 sm:leading-7 bg-gradient-to-b from-[#1a1d22] to-[#121418] border border-[rgba(255,255,255,0.05)] shadow-inner max-h-56 sm:max-h-60 overflow-y-auto scrollbar-hide">
            {active === "about" && <AboutMe />}
            {active === "exp" && <Experiences />}
            {active === "rec" && <Recommended />}
          </div>
        </div>
      </div>
    </div>
  );
}

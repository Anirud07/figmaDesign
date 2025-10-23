

import React from "react";

export default function ImageCard({ src }) {
  return (
    <div className="min-w-[180px] max-w-[220px] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(2,6,12,0.6)]">
      <div className="rounded-xl overflow-hidden bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.15))]">
        <img
          src={src}
          alt="gallery"
          className="object-cover w-[220px] h-[140px] transform transition-transform duration-300 hover:scale-105"
        />
      </div>
    </div>
  );
}

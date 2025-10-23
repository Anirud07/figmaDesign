import React from "react";

export default function ImageCard({ src }) {
  return (
    <div className="min-w-[140px] sm:min-w-[180px] max-w-[180px] sm:max-w-[220px] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(2,6,12,0.6)] flex-shrink-0">
      <div className="rounded-xl overflow-hidden bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.15))]">
        <img
          src={src}
          alt="gallery"
          className="object-cover w-full h-[100px] sm:h-[140px] md:h-[160px] transform transition-transform duration-300 hover:scale-105"
        />
      </div>
    </div>
  );
}

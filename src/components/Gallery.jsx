import React, { useState, useRef } from "react";
import ImageCard from "./ImageCard";

function IconLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15 18l-6-6 6-6" stroke="#e6eef8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 6l6 6-6 6" stroke="#e6eef8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconPlus() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Gallery() {

  const initial = [
    "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496318447583-f524534e9ce1?q=80&w=800&auto=format&fit=crop"
  ];
  const [images, setImages] = useState(initial);
  const rowRef = useRef();

  const addImage = () => {
    const url = prompt("Paste an image URL (direct image link):");
    if (url) setImages((s) => [...s, url]);
  };

  const scroll = (dir) => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({ left: dir * 220, behavior: "smooth" }); // smaller scroll for mobile
  };

  return (
    <div className="card-glass rounded-[18px] p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full border border-[rgba(255,255,255,0.06)] flex items-center justify-center text-gray-300 text-xs">?</div>
          <div className="inner-pill px-3 py-1 sm:px-4 sm:py-2 rounded-full font-semibold text-sm sm:text-base">Gallery</div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button onClick={addImage} className="neu-btn px-3 py-2 sm:px-4 sm:py-2 rounded-full flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.02)]">
              <IconPlus/>
            </div>
            <span className="font-medium">ADD IMAGE</span>
          </button>

          <button onClick={() => scroll(-1)} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neu-btn flex items-center justify-center">
            <IconLeft />
          </button>
          <button onClick={() => scroll(1)} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neu-btn flex items-center justify-center">
            <IconRight />
          </button>
        </div>
      </div>

      <div ref={rowRef} className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide py-2">
        {images.map((src, i) => (
          <ImageCard key={i} src={src} />
        ))}
      </div>
    </div>
  );
}

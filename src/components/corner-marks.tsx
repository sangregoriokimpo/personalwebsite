import React from "react";

export function CornerMarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-[10px] z-20"
    >
      <span className="absolute left-0 top-0 size-2.5 border-l border-t border-[#3db8f5]/70" />
      <span className="absolute right-0 top-0 size-2.5 border-r border-t border-[#8b9cf8]/70" />
      <span className="absolute bottom-0 left-0 size-2.5 border-b border-l border-[#b085f0]/70" />
      <span className="absolute bottom-0 right-0 size-2.5 border-b border-r border-[#f26cb4]/70" />
    </div>
  );
}

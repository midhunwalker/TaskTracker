import React from "react";
import { Pencil } from "lucide-react";

const EditUserSvgIcon: React.FC = () => {
  return (
    <div className="relative inline-block">
      {/* Main User Icon */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="bg-sky-500 rounded"
      >
        {/* User Head */}
        <circle
          cx="16"
          cy="12"
          r="4"
          stroke="white"
          strokeWidth="1"
          fill="none"
        />

        {/* Shoulders Arc - shifted more to the left */}
        <path
  d="M8 23.5 A8 8 0 0 1 24 23.5"
  stroke="white"
  strokeWidth="1"
  fill="none"
  strokeLinecap="round"
/>
      </svg>

      {/* Pencil Icon positioned at bottom right */}
      <Pencil
        size={14.5}
        className="absolute bottom-0 right-0 text-white bg-sky-500 rounded-full p-[2px] shadow"
      />
    </div>
  );
};

export default EditUserSvgIcon;

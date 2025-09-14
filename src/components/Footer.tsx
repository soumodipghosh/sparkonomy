import React from "react";
import img from "../assets/image.png";

export const Footer: React.FC = () => {
  return (
    <footer className="px-4 py-6 text-center border-t border-gray-200">
      <p className="text-sm font-medium text-gray-800 mb-1 flex items-center justify-center gap-0.5">
        <span className="text-gray-500 font-bold">Spark</span>
        <img src={img} alt="logo" className="w-4 h-4 inline-block" />
        <span className="text-gray-500 font-medium">nomy</span>
      </p>
      <p className="text-xs text-gray-500">sparking the creator economy</p>
    </footer>
  );
};

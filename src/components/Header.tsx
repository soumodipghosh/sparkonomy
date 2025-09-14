import React from "react";
import { ArrowLeft } from "lucide-react";
import im from "../assets/img.png"

type HeaderProps = {
  title: string;
  onBack?: () => void;
};

export const Header: React.FC<HeaderProps> = ({ title, onBack }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[900px] mx-auto flex items-center justify-between p-4">
        
        {/* Back button (only shows if onBack is given) */}
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-gray-600 hover:text-gray-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back</span>
          </button>
        ) : (
          <div className="w-16" /> // empty space to keep layout balanced
        )}

        {/* Page title */}
        <h1 className="flex-1 text-center text-lg font-semibold text-gray-900">
          {title}
        </h1>

        {/* Simple circle logo on right side */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center cursor-pointer">
            
            <img src={im} alt="" />
          
        </div>
      </div>
    </header>
  );
};

import React from "react";
import { Plus, Upload } from "lucide-react";

type CreateInvoiceCardProps = {
  onCreateNew: () => void;
  onUploadExisting: () => void;
};

export const CreateInvoiceCard: React.FC<CreateInvoiceCardProps> = ({
  onCreateNew,
  onUploadExisting,
}) => {
  return (
    <div className="w-full max-w-[900px] mx-auto px-4 py-8">
      {/* Main card */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 text-center">
        
        {/* Create new invoice button */}
        <button
          onClick={onCreateNew}
          className="w-full flex flex-col items-center justify-center mb-4 group"
        >
          <div className="w-16 h-16 mb-4 rounded-full bg-white border-2 border-purple-400 flex items-center justify-center transition-transform cursor-pointer">
            <Plus className="w-8 h-8 text-purple-500 group-hover:scale-105" />
          </div>
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Create New Invoice
          </h2>
          <p className="text-sm text-purple-600">
            Start by creating and sending a new invoice
          </p>
        </button>
      </div>

      {/* Upload existing invoice */}
      <button
        onClick={onUploadExisting}
        className="w-full mt-4 flex items-center justify-center gap-2 py-3 text-sm text-purple-600 hover:text-purple-700"
      >
        <Upload className="w-4 h-4 cursor-pointer" />
        Or Upload an existing invoice and set payment reminder
      </button>
    </div>
  );
};

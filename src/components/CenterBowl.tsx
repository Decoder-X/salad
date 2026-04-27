import React from "react";
import { useIngredientStore } from "../store/useIngredientStore";

const CenterBowl: React.FC = () => {
  const selectedBowl = useIngredientStore((state) => state.selectedBowl);
  const slots = useIngredientStore((state) => state.slots);
  const clearSelection = useIngredientStore((state) => state.clearSelection);

  const activeIngredients = Object.values(slots).filter(
    (i) => i !== null
  );

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] mt-4 lg:mt-0">

      {/* Button Row */}
      <div className="flex gap-3 mb-6 items-center">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">
          Salaatti
        </button>
        <button className="px-4 py-2 bg-green-500 text-white rounded">
          Rahka
        </button>

        {/* ICON BUTTONS */}
        <div className="flex gap-2">
          
          {/* Undo */}
          <button
            onClick={() => alert("Feature coming soon!")}
            className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
          >
            ↩️
          </button>

          {/* Save */}
          <button
            onClick={() => alert("Feature coming soon!")}
            className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
          >
            💾
          </button>

          {/* Trash */}
          <button
            onClick={() => {
              const confirmed = window.confirm(
                "Are you sure you want to empty the bowl?"
              );
              if (confirmed) {
                clearSelection();
              }
            }}
            className="w-8 h-8 flex items-center justify-center bg-red-200 rounded-full hover:bg-red-300"
          >
            🗑️
          </button>

        </div>
      </div>

      {/* Big Bowl */}
      <div className="w-80 h-80 rounded-full border-[12px] border-gray-200 bg-gray-50 flex items-center justify-center shadow-inner relative p-4">
        
        {activeIngredients.length === 0 ? (
          <span className="text-gray-400">Bowl</span>
        ) : (
          <div className="flex flex-wrap gap-2 justify-center">
            {activeIngredients.map((ingredient, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
              >
                {ingredient.name}
              </span>
            ))}
          </div>
        )}

      </div>

      {/* Bottom Info */}
      <div className="mt-4 flex flex-col items-center gap-1 text-gray-700">
        <span>100 g / 1,99 €</span>
        <span>
          {selectedBowl ? selectedBowl.volume : 0} ml
        </span>
      </div>

    </div>
  );
};

export default CenterBowl;
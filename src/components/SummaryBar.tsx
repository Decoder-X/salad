import { Link } from "react-router-dom";
import { useIngredientStore } from "./store/useIngredientStore";
import { calculateTotalWeight } from "../utils/calculations";

export function SummaryBar() {
  const slots = useIngredientStore((state) => state.slots);
  const removeIngredientStore = useIngredientStore(
    (state) => state.removeIngredient
  );

  // Active ingredients
  const activeIngredients = Object.values(slots).filter(
    (item): item is NonNullable<typeof item> => item !== null
  );

  // ✅ Total weight (grams)
  const totalWeight = calculateTotalWeight(activeIngredients);

  // ✅ Total price (€)
  const totalPrice = activeIngredients.reduce(
    (sum, item) =>
      sum +
      ((item.price || 0) * (item.weight_grams || 0)) / 100,
    0
  );

  return (
    <div className="bg-zinc-800 rounded-[3rem] p-8 text-white w-full flex flex-col md:flex-row gap-8 shadow-xl">
      
      {/* LEFT: Selected Ingredients */}
      <div className="flex-1 bg-[#3a3a3a] rounded-3xl p-6 min-h-[150px] shadow-inner">
        <h3 className="font-bold text-lg mb-4">
          Selected ingredients
        </h3>

        {activeIngredients.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {activeIngredients.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2 bg-zinc-700 px-3 py-2 rounded-full"
              >
                <span>{item.name}</span>
                <button
                  onClick={() => removeIngredientStore(item.id)}
                  className="text-white font-bold"
                >
                  x
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">
            No ingredients selected yet
          </p>
        )}
      </div>

      {/* RIGHT: Summary */}
      <div className="flex-1 flex flex-col justify-center items-center gap-6">
        
        {/* Title + Count Pill */}
        <div className="flex items-center gap-3">
          <h3 className="font-bold text-lg">Total</h3>
          <span className="px-3 py-1 bg-zinc-600 rounded-full text-sm">
            {activeIngredients.length}{" "}
            {activeIngredients.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Weight */}
        <div>
          <p className="text-gray-400 text-center mb-1">
            Arvioitu paino
          </p>
          <div className="bg-white text-black font-black text-2xl py-3 w-32 rounded-full shadow-md text-center">
            {totalWeight} g
          </div>
        </div>

        {/* Price */}
        <div>
          <p className="text-gray-400 text-center mb-1">
            Price
          </p>
          <div className="bg-white text-black font-black text-2xl py-3 w-32 rounded-full shadow-md text-center">
            {totalPrice.toFixed(2)} €
          </div>
        </div>

        <Link to="/print">Print</Link>
      </div>
    </div>
  );
}
import { describe, it, expect } from "vitest";
import { calculateTotalWeight } from "./calculations";

describe("calculateTotalWeight", () => {
  it("should calculate total weight correctly", () => {
    const mockIngredients = [
      { id: 1, name: "Chicken", weight_grams: 50 },
      { id: 2, name: "Rice", weight_grams: 100 },
    ];

    const result = calculateTotalWeight(mockIngredients as any);

    expect(result).toBe(150);
  });
});
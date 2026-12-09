export const PRODUCT_CATEGORIES = ["robot", "physical-ai", "smart-device", "module", "not-sure"] as const;
export const PRODUCT_CATEGORY_LABELS: Record<(typeof PRODUCT_CATEGORIES)[number], string> = {
  robot: "Robot", "physical-ai": "Physical AI device", "smart-device": "Smart / connected device", module: "Module or component", "not-sure": "Not sure yet",
};
export function productCategoryLine(value: string): string {
  const category = PRODUCT_CATEGORIES.find(category => category === value);
  if (!category) throw new Error("A product category is required");
  return `What are you building?: ${PRODUCT_CATEGORY_LABELS[category]}`;
}
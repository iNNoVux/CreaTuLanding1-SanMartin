import { products } from "../data/products";

const withDelay = (data, ms = 700) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

export const getProducts = (categoryId) => {
  if (!categoryId) return withDelay(products);

  const filtered = products.filter((p) => p.category === categoryId);
  return withDelay(filtered);
};

export const getProductById = (itemId) => {
  const item = products.find((p) => p.id === itemId);
  return withDelay(item);
};

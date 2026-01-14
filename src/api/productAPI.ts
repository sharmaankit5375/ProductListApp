import { Product } from "../types/product";

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch("https://dummyjson.com/products");
  const json = await res.json();
  return json.products;
};

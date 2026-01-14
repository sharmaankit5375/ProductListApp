import { Product } from "../types/product";

export interface ProductState {
  products: Product[];
}

export type ProductAction = { type: "GET_PRODUCTS"; payload: Product[] };

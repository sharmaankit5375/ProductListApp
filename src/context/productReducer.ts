import { ProductState, ProductAction } from "./productTypes";

export const initialState: ProductState = {
  products: [],
};

export const productReducer = (
  state: ProductState,
  action: ProductAction
): ProductState => {
  switch (action.type) {
    case "GET_PRODUCTS":
      return { ...state, products: action.payload };
    default:
      return state;
  }
};

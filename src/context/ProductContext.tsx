import { createContext, useReducer, ReactNode } from "react";
import { productReducer, initialState } from "./productReducer";
import { ProductState, ProductAction } from "./productTypes";

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

export const ProductContext = createContext<ProductContextType>(
  {} as ProductContextType
);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

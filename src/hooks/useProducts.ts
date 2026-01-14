import { useEffect, useState } from "react";
import { fetchProducts } from "../api/productAPI";
import { Product } from "../types/product";

interface ApiState {
  data: Product[];
  loading: boolean;
  error: string | null;
}

export const useProducts = (): ApiState => {
  const [state, setState] = useState<ApiState>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    debugger;
    fetchProducts()
      .then((products) =>
        setState({ data: products, loading: false, error: null })
      )
      .catch(() =>
        setState({
          data: [],
          loading: false,
          error: "Somthing went wrong, Error in fetching products",
        })
      );
  }, []);

  return state;
};

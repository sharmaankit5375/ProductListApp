import { useContext, useEffect, useMemo } from "react";
import { useProducts } from "../hooks/useProducts";
import { ProductContext } from "../context/ProductContext";
import ProductList from "../components/ProductList/ProductList";

const ProductHome = () => {
  const { dispatch } = useContext(ProductContext);
  const { data, loading, error } = useProducts();
  const memoizedProducts = useMemo(() => data ?? [], [data]);

  useEffect(() => {
    if (memoizedProducts.length) {
      dispatch({
        type: "GET_PRODUCTS",
        payload: memoizedProducts,
      });
    }
  }, [memoizedProducts, dispatch]);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;
  return <ProductList />;
};

export default ProductHome;

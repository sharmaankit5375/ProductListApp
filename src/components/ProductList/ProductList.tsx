import { useContext, useMemo } from "react";
import { ProductContext } from "../../context/ProductContext";
import Item from "./Item";

const ProductList = () => {
  const { state } = useContext(ProductContext);

  const memoizedList = useMemo(() => {
    return state.products.map((product) => (
      <Item key={product.id} product={product} />
    ));
  }, [state.products]);

  return <div>{memoizedList}</div>;
};

export default ProductList;

import { Product } from "../../types/product";
import ImageGallery from "../ImageGallery/ImageGallery";

const Item = ({ product }: { product: Product }) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: 16 }}>
      <ImageGallery thumbnail={product.thumbnail} images={product.images} />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <strong>₹ {product.price}</strong>
    </div>
  );
};

export default Item;

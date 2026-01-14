import { useState } from "react";
import ImageModal from "./ImageModal";
import "./ImageGallery.css";

interface Props {
  thumbnail: string;
  images: string[];
}

const ImageGallery = ({ thumbnail, images }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="thumbnail-grid">
        <div className="thumbnail-wrapper" onClick={() => setIsOpen(true)}>
          <img src={thumbnail} alt="product" />
        </div>
      </div>

      {isOpen && (
        <ImageModal
          images={images}
          activeIndex={0}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default ImageGallery;

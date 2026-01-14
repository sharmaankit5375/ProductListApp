import { useEffect, useState } from "react";
import "./ImageGallery.css";

interface Props {
  images: string[];
  activeIndex: number;
  onClose: () => void;
}

const ImageModal = ({ images, activeIndex, onClose }: Props) => {
  const [index, setIndex] = useState(activeIndex);

  const next = () => {
    setIndex((prev) => {
      const nextIndex = (prev + 1) % images.length;
      return nextIndex;
    });
  };

  const prev = () => {
    setIndex((prev) => {
      const prevIndex = (prev - 1 + images.length) % images.length;
      return prevIndex;
    });
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <button className="nav-btn left" onClick={prev}>
          ◀
        </button>

        <img src={images[index]} alt="zoomed" className="modal-image" />

        <button className="nav-btn right" onClick={next}>
          ▶
        </button>
      </div>
    </div>
  );
};

export default ImageModal;

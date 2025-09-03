import { useState } from "react";
import ProductOverlay from "./ProductOverlay";

function ProductCard({ product, index, currentPage, isLoading }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      key={`${product.id}-${currentPage}`}
      className={`relative overflow-hidden rounded-lg flex flex-col items-center justify-center
                 transition-all duration-500 ease-in-out
                 ${isLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={product.image}
        alt={product.alt}
        className="w-full h-full object-contain rounded-lg"
        loading="lazy"
        decoding="async"
      />

      {isHovered && <ProductOverlay product={product} />}
    </div>
  );
}

export default ProductCard;

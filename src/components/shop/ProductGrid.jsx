import ProductCard from "./ProductCard";

function ProductGrid({ visibleProducts, currentPage, isLoading }) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
      {visibleProducts.map((product, index) => (
        <ProductCard
          key={`${product.id}-${currentPage}`}
          product={product}
          index={index}
          currentPage={currentPage}
          isLoading={isLoading}
        />
      ))}
      {visibleProducts.length === 0 && (
        <p className="grid grid-cols-1 gap-6 mt-6 text-black text-bold text-2xl">
          No products found
        </p>
      )}
    </div>
  );
}

export default ProductGrid;

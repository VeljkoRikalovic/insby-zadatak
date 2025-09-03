import { useState } from "react";
import { allProducts } from "./Products";
import TabNavigation from "./TabNavigation";
import ProductGrid from "./ProductGrid";
import Container from "../Container";

function Shop() {
  const [activeTab, setActiveTab] = useState("Random");
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const tabs = ["Random", "Cat", "Dogs", "Fish", "Birds"];
  const itemsPerPage = 3;

  const getFilteredProducts = () => {
    if (activeTab === "Random") {
      return allProducts;
    }
    return allProducts.filter((product) => product.category === activeTab);
  };

  const filteredProducts = getFilteredProducts();
  const startIndex = currentPage * itemsPerPage;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const hasMoreProducts = startIndex + itemsPerPage < filteredProducts.length;

  const handleTabChange = (tab) => {
    setIsLoading(true);
    setTimeout(() => {
      setActiveTab(tab);
      setCurrentPage(0);
      setIsLoading(false);
    }, 150);
  };

  const handleViewMore = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setCurrentPage((prev) => prev + 1);
      setIsLoading(false);
    }, 150);
  };

  return (
    <Container title="Shop">
      <h3 className="md:text-2xl font-bold text-[#101828] mb-4">
        Featured Products
      </h3>
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      <ProductGrid
        visibleProducts={visibleProducts}
        currentPage={currentPage}
        isLoading={isLoading}
      />
      {hasMoreProducts && (
        <button
          onClick={handleViewMore}
          className="self-end mt-4 text-ms font-bold text-[#101828] cursor-pointer bg-transparent border-none"
          aria-label="View more products"
        >
          View More &gt;&gt;
        </button>
      )}
    </Container>
  );
}

export default Shop;

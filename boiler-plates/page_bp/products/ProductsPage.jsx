import React, { useState, useEffect } from "react";
import ProductCard from "../../card_bp/ProductCard";
import Modal from "../../model_bp/Modal";
import { useToast } from "../../context_bp/ToastContext";
import {
  getAllProducts,
  searchProducts,
  getProductsByCategory,
  getAllCategories,
} from "../../service_bp/productService";
import Loader from "../../components/Loader";
import "./ProductsPage.css";

const ProductsPage = () => {
  const { addToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState(["all"]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const fetchedCategories = await getAllCategories();
        setCategories(["all", ...fetchedCategories]);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch products based on search and category
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      try {
        setLoading(true);
        let filteredProducts;

        if (searchQuery) {
          filteredProducts = await searchProducts(searchQuery);
        } else if (selectedCategory !== "all") {
          filteredProducts = await getProductsByCategory(selectedCategory);
        } else {
          filteredProducts = await getAllProducts();
        }

        setProducts(filteredProducts);
        setError(null);
      } catch (error) {
        setError("Failed to fetch products. Please try again later.");
        console.error("Error fetching filtered products:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchFilteredProducts, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
      setError(null);
    } catch (error) {
      setError("Failed to fetch products. Please try again later.");
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    // Here you would typically add the product to your cart state/context
    // For now, we'll just show the toast
    addToast(
      `${product.title} added to cart successfully!`,
      'success',
      3000
    );
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <div className="products-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="category-filter">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading && <Loader message="Loading products..." />}

      {error && (
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchProducts} className="retry-button">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={() => handleProductClick(product)}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </div>
      )}
      {selectedProduct && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={selectedProduct.title}
          subtitle={`$${selectedProduct.price.toFixed(2)}`}
          onOk={() => {
            handleAddToCart(selectedProduct);
            handleCloseModal();
          }}
          onCancel={handleCloseModal}
          showOverlay={true}
        >
          <div className="product-detail">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="product-detail-image"
            />
            <div className="product-detail-info">
              <p className="product-detail-description">
                {selectedProduct.description}
              </p>
              <div className="product-detail-meta">
                <span className="product-detail-category">
                  Category: {selectedProduct.category}
                </span>
                <span className="product-detail-rating">
                  Rating: {selectedProduct.rating?.rate || "N/A"}/5
                </span>
                <span className="product-detail-stock">
                  Stock: {selectedProduct.rating?.count || "N/A"} units
                </span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ProductsPage;

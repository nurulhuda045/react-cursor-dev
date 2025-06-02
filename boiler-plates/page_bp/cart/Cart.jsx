import React, { useState, useEffect } from 'react';
import {
  Table,
  TableHeader,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell
} from '../../table_bp/Table';
import Modal from '../../model_bp/Modal';
import { cartService } from '../../service_bp/cartService';
import './Cart.css';
import Loader from '../../loader_bp/Loader';

const Cart = () => {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchCartData();
  }, []);

  const fetchCartData = async () => {
    try {
      setLoading(true);
      const cart = await cartService.getCart();
      const productsWithDetails = await Promise.all(
        cart.products.map(async (product) => {
          const details = await cartService.getProductDetails(product.productId);
          return {
            ...details,
            quantity: product.quantity
          };
        })
      );
      setCartData({
        ...cart,
        products: productsWithDetails
      });
    } catch (err) {
      setError('Failed to fetch cart data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const calculateTotal = () => {
    if (!cartData) return 0;
    return cartData.products.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  if (loading) {
    return <Loader message='Loading cart data...' />
  }

  if (error) {
    return <div className="cart-error">{error}</div>;
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      
      <Table zebraPattern>
        <TableHeader>
          <TableHeaderCell>Product</TableHeaderCell>
          <TableHeaderCell>Price</TableHeaderCell>
          <TableHeaderCell>Quantity</TableHeaderCell>
          <TableHeaderCell>Total</TableHeaderCell>
        </TableHeader>
        <TableBody>
          {cartData?.products.map((product) => (
            <TableRow 
              key={product.id}
              className="cart-row"
              onClick={() => handleProductClick(product)}
            >
              <TableCell>
                <div className="product-cell">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="product-image"
                  />
                  <span className="product-title">{product.title}</span>
                </div>
              </TableCell>
              <TableCell>${product.price.toFixed(2)}</TableCell>
              <TableCell>{product.quantity}</TableCell>
              <TableCell>${(product.price * product.quantity).toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="cart-summary">
        <div className="cart-total">
          <span>Total:</span>
          <span>${calculateTotal().toFixed(2)}</span>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedProduct?.title}
        onOk={() => setIsModalOpen(false)}
        onCancel={() => setIsModalOpen(false)}
        okText="Close"
        showOverlay
      >
        {selectedProduct && (
          <div className="product-details">
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.title} 
              className="product-detail-image"
            />
            <div className="product-info">
              <p className="product-description">{selectedProduct.description}</p>
              <p className="product-category">Category: {selectedProduct.category}</p>
              <p className="product-price">Price: ${selectedProduct.price.toFixed(2)}</p>
              <p className="product-quantity">Quantity: {selectedProduct.quantity}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Cart; 
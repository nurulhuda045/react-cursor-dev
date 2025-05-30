import React from 'react';
import './ProductCard.css';

/**
 * ProductCard Component
 * @param {Object} props
 * @param {string} props.image - URL of the product image
 * @param {string} props.title - Product title
 * @param {number} props.price - Product price
 * @param {string} props.description - Short product description
 * @param {string} [props.buttonText='Add to cart'] - Custom button text
 * @param {Function} [props.onClick] - Callback function when button is clicked
 */
const ProductCard = ({
  image,
  title,
  price,
  description,
  buttonText = 'Add to cart',
  onClick
}) => {
  return (
    <div className="product-card">
      <div className="product-card__image-container">
        <img 
          src={image} 
          alt={title} 
          className="product-card__image"
        />
      </div>
      <div className="product-card__content">
        <div className="product-card__content-top">
          <h3 className="product-card__title">{title}</h3>
          <p className="product-card__price">${price.toFixed(2)}</p>
        </div>
        <p className="product-card__description">{description}</p>
        <button 
          className="product-card__button"
          onClick={onClick}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default ProductCard; 
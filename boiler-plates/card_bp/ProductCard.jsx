import React from 'react';
import './ProductCard.css';

/**
 * ProductCard Component
 * @param {Object} props
 * @param {string} props.image - URL of the product image
 * @param {string} props.title - Product title
 * @param {number} props.price - Product price
 * @param {string} props.description - Short product description
 * @param {Object} props.rating - Rating object with rate and count
 * @param {string} [props.buttonText='Add to cart'] - Custom button text
 * @param {Function} [props.onClick] - Callback function when card is clicked
 * @param {Function} [props.onAddToCart] - Callback function when add to cart button is clicked
 */
const ProductCard = ({
  image,
  title,
  price,
  description,
  rating = { rate: 0, count: 0 },
  buttonText = 'Add to cart',
  onClick,
  onAddToCart
}) => {
  const handleCardClick = (e) => {
    // Prevent card click if clicking on the button
    if (e.target.closest('.product-card__button')) {
      return;
    }
    onClick?.(e);
  };

  const handleButtonClick = (e) => {
    e.stopPropagation(); // Prevent card click when clicking button
    onAddToCart?.(e);
  };

  return (
    <div 
      className="product-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick(e);
        }
      }}
    >
      <div className="product-card__image-container">
        <img 
          src={image} 
          alt={title} 
          className="product-card__image"
        />
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{title}</h3>
        <div className="product-card__rating">
          <div className="product-card__stars">
            {[...Array(5)].map((_, index) => (
              <span 
                key={index} 
                className={`product-card__star ${index < rating.rate ? 'filled' : ''}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="product-card__review-count">({rating.count} reviews)</span>
        </div>
        <p className="product-card__price">${price.toFixed(2)}</p>
        <p className="product-card__description">{description}</p>
        <button 
          className="product-card__button"
          onClick={handleButtonClick}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default ProductCard; 
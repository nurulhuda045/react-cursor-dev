import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

export const cartService = {
  getCart: async (cartId = 1) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/carts/${cartId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw error;
    }
  },

  getProductDetails: async (productId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product details:', error);
      throw error;
    }
  }
}; 
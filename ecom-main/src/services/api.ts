const API_BASE_URL = 'http://localhost:4000/api/v1';

class ApiService {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth APIs
  async signIn(credentials: { email: string; password: string }) {
    return this.request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async signUp(userData: any) {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async validateToken() {
    return this.request('/auth/validateSession', {
      method: 'POST',
    });
  }

  // Product APIs
  async getAllProducts(params?: any) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.request(`/products${queryString}`);
  }

  async getProduct(id: string) {
    return this.request(`/products/${id}`);
  }

  async getSpecialProducts() {
    return this.request('/products/special');
  }

  async getFilteredProducts(filters: any) {
    const queryString = `?${new URLSearchParams(filters).toString()}`;
    return this.request(`/products/filter${queryString}`);
  }

  // Cart APIs
  async addToCart(productData: any) {
    return this.request('/carts', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async getCart() {
    return this.request('/carts');
  }

  async updateCartItem(id: string, quantity: number) {
    return this.request(`/carts/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(id: string) {
    return this.request(`/carts/${id}`, {
      method: 'DELETE',
    });
  }

  async applyCoupon(couponCode: string) {
    return this.request('/carts/apply-coupon', {
      method: 'POST',
      body: JSON.stringify({ couponCode }),
    });
  }

  // Order APIs
  async createOrder(cartId: string, orderData: any) {
    return this.request(`/orders/${cartId}`, {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async createCashOrder(orderData: any) {
    return this.request('/orders/user-cart', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders() {
    return this.request('/orders');
  }

  async getAllOrders() {
    return this.request('/orders/all');
  }

  // Category APIs
  async getCategories() {
    return this.request('/categories');
  }

  // Brand APIs
  async getBrands() {
    return this.request('/brands');
  }

  // User APIs
  async getUserProfile() {
    return this.request('/users/profile');
  }

  async updateUserProfile(userData: any) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }
}

export const apiService = new ApiService(API_BASE_URL);
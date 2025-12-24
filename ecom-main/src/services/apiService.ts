import { baseHandler } from "./baseHandler";

// Product interfaces
export interface Product {
  _id: string;
  id: string;
  title: string;
  description: string;
  type: string;
  brand: string;
  category: string;
  price: number;
  sale_price?: number;
  discount?: number;
  stock: number;
  new: boolean;
  sale: boolean;
  images: ProductImage[];
  variants?: ProductVariant[];
  tags?: string[];
  colors?: string[];
  size?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  image_id: number;
  id: string;
  alt: string;
  src: string;
  __typename: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  color: string;
  image_id: number;
}

// Category interfaces
export interface Category {
  _id: string;
  name: string;
  slug: string;
  Image: string;
  createdAt: string;
  updatedAt: string;
}

// Brand interfaces
export interface Brand {
  _id: string;
  name: string;
  slug: string;
  Image: string;
  createdAt: string;
  updatedAt: string;
}

// Banner interfaces
export interface Banner {
  _id: string;
  title1: string;
  title2: string;
  subTitle1: string;
  btn: string;
  category: string;
  Image: string;
  createdAt: string;
  updatedAt: string;
}

// Cart interfaces
export interface CartItem {
  _id: any;
  productId: string | Product;
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  userId: string;
  cartItem: CartItem[];
  totalPrice: number;
  totalPriceAfterDiscount?: number;
  discount?: number;
}

// Wishlist interfaces
export interface Wishlist {
  _id: string;
  userId: string;
  products: string[];
}

// Product API Services
export const fetchAllProducts = async (params?: any): Promise<Product[]> => {
  const response = await baseHandler<{ message: string; getAllProducts: Product[] }>({
    method: "GET",
    url: "products",
    params,
  });
  return response.getAllProducts;
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const response = await baseHandler<{ message: string; getSpecificProduct: Product }>({
    method: "GET",
    url: `products/${id}`,
  });
  return response.getSpecificProduct;
};

export const fetchFilteredProducts = async (filters: {
  category?: string;
  type?: string;
  brand?: string;
  new?: boolean;
  sale?: boolean;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Product[]> => {
  const response = await baseHandler<{ message: string; products: Product[] }>({
    method: "GET",
    url: "products/filter",
    params: filters,
  });
  return response.products;
};

export const fetchSpecialProducts = async (params: { new?: boolean; sale?: boolean }): Promise<Product[]> => {
  const response = await baseHandler<{ message: string; products: Product[] }>({
    method: "GET",
    url: "products/special",
    params,
  });
  return response.products;
};

// Category API Services
export const fetchCategories = async (): Promise<Category[]> => {
  const response = await baseHandler<{ message: string; getAllCategories: Category[] }>({
    method: "GET",
    url: "categories",
  });
  return response.getAllCategories;
};

// Brand API Services
export const fetchBrands = async (): Promise<Brand[]> => {
  const response = await baseHandler<{ message: string; getAllBrands: Brand[] }>({
    method: "GET",
    url: "brands",
  });
  return response.getAllBrands;
};

// Banner API Services
export const fetchBanners = async (): Promise<Banner[]> => {
  const response = await baseHandler<{ message: string; banners: Banner[] }>({
    method: "GET",
    url: "banner",
  });
  return response.banners;
};

// Cart API Services
export const addToCartAPI = async (productId: string, quantity: number = 1): Promise<Cart> => {
  const response = await baseHandler<{ message: string; result: Cart }>({
    method: "POST",
    url: "carts",
    data: { productId, quantity }
  });
  return response.result;
};

export const getCartAPI = async (): Promise<Cart> => {
  const response = await baseHandler<{ message: string; cart: Cart }>({
    method: "GET",
    url: "carts"
  });
  return response.cart;
};

export const updateCartItemAPI = async (productId: string, quantity: number): Promise<Cart> => {
  const response = await baseHandler<{ message: string; cart: Cart }>({
    method: "PUT",
    url: `carts/${productId}`,
    data: { quantity }
  });
  return response.cart;
};

export const removeFromCartAPI = async (itemId: string): Promise<Cart> => {
  const response = await baseHandler<{ message: string; cart: Cart }>({
    method: "DELETE",
    url: `carts/${itemId}`
  });
  return response.cart;
};

// Wishlist API Services
export const addToWishlistAPI = async (productId: string): Promise<Wishlist> => {
  const response = await baseHandler<{ message: string; wishList: Wishlist }>({
    method: "PATCH",
    url: "wishlist",
    data: { productId }
  });
  return response.wishList;
};

export const removeFromWishlistAPI = async (productId: string): Promise<Wishlist> => {
  const response = await baseHandler<{ message: string; wishList: Wishlist }>({
    method: "DELETE",
    url: "wishlist",
    data: { productId }
  });
  return response.wishList;
};

export const getWishlistAPI = async (): Promise<Wishlist> => {
  const response = await baseHandler<{ message: string; wishList: Wishlist }>({
    method: "GET",
    url: "wishlist"
  });
  return response.wishList;
};

// Color service (dummy data as requested)
export interface Color {
  id: string;
  name: string;
  value: string;
}

// Order interfaces
export interface Order {
  _id: string;
  userId: string;
  cartItem: CartItem[];
  shippingAddress: {
    street: string;
    city: string;
    phone: number;
  };
  orderStatus: 'processing' | 'pending' | 'shipped' | 'delivered' | 'canceled';
  paymentMethod: 'card' | 'cash';
  isPaid: boolean;
  isDelivered: boolean;
  totalOrderPrice: number;
  orderAt?: Date;
  paidAt?: Date;
  deliveredAt?: Date;
}

// Order API Services
export const createCashOrderAPI = async (orderData: {
  shippingAddress: {
    street: string;
    city: string;
    phone: number;
  };
}): Promise<Order> => {
  const response = await baseHandler<{ message: string; order: Order }>({
    method: "POST",
    url: "orders/user-cart",
    data: orderData
  });
  return response.order;
};

export const getUserOrdersAPI = async (): Promise<Order[]> => {
  const response = await baseHandler<{ message: string; order: Order }>({
    method: "GET",
    url: "orders"
  });
  return response.order ? [response.order] : [];
};

export const fetchColors = async (): Promise<Color[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', name: 'Red', value: 'red' },
        { id: '2', name: 'Blue', value: 'blue' },
        { id: '3', name: 'Green', value: 'green' },
        { id: '4', name: 'Black', value: 'black' },
        { id: '5', name: 'White', value: 'white' },
        { id: '6', name: 'Yellow', value: 'yellow' },
        { id: '7', name: 'Purple', value: 'purple' },
        { id: '8', name: 'Orange', value: 'orange' },
      ]);
    }, 300);
  });
};
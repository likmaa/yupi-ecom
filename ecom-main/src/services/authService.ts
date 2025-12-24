import { baseHandler } from "./baseHandler";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
}

// Auth API Services
export const loginAPI = async (credentials: LoginRequest): Promise<AuthResponse> => {
  const response = await baseHandler<AuthResponse>({
    method: "POST",
    url: "auth/signin",
    data: credentials,
  });
  
  // Store token in localStorage
  if (response.token) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
  }
  
  return response;
};

export const registerAPI = async (userData: RegisterRequest): Promise<AuthResponse> => {
  const response = await baseHandler<AuthResponse>({
    method: "POST",
    url: "auth/signup",
    data: userData,
  });
  
  // Store token in localStorage
  if (response.token) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
  }
  
  return response;
};

export const logoutAPI = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('cartList');
  localStorage.removeItem('wishlist');
};

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const isAuthenticated = () => {
  return !!getToken();
};
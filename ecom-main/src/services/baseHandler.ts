import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:4000/api/v1/",
  timeout: 10000,
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const baseHandler = async <T>(config: AxiosRequestConfig): Promise<T> => {
  try {
    const response: AxiosResponse<T> = await apiClient(config);
    return response.data; // Return the response data
  } catch (error: any) {
    if (error.response) {
      // Handle HTTP errors
      const { status, data } = error.response;
      console.error(`Error ${status}:`, data);
      throw new Error(data.message || "An error occurred");
    } else if (error.request) {
      // Handle network errors
      console.error("Network error:", error.request);
      throw new Error("Network error. Please try again.");
    } else {
      // Handle other errors
      console.error("Error:", error.message);
      throw new Error(error.message || "An unexpected error occurred");
    }
  }
};
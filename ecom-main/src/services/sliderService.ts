// Re-export from apiService for backward compatibility
export {
  fetchBanners as fetchBannerData,
  fetchCategories as fetchCategory,
  fetchBrands,
  fetchColors,
  type Banner as BannerData,
  type Category as CategoryList,
  type Brand,
  type Color
} from './apiService';
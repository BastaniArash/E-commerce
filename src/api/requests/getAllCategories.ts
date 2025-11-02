import api from "../axios";

export const allCategories = async () => {
  const response = await api.get(`category/categories`);
  return response.data;
};
import api from "../axios";

export const getListCategory = async () => {
  const response = await api.get("category/categories");
  return response.data;
};

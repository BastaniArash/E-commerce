import type { Category } from "../../types/product";
import api from "../axios";

export const getListCategory = async () => {
  const response = await api.get<Category[]>("category/categories");
  return response.data;
};

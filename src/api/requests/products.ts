import type { ProductPageResponse } from "../../types/product";
import api from "../axios";

export const getAllProducts = async () => {
  const response = await api.get("/products/allproducts");
  return response.data;
};

export const getAllProductsPagination = async (size = 6, page = 1) => {
  const response = await api.get<ProductPageResponse>(`/products?size=${size}&page=${page}`);
  return response.data;
};
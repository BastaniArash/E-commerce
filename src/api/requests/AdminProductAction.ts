import api from "../axios";

export const deleteProduct = (id: string) => api.delete(`/products/${id}`);

export const updateProduct = async (id: string, productData: Record<string, string | number | Blob>) => {
    
  const formData = new FormData();
  for (const key in productData) {
    const value = productData[key];
    formData.append(key, value instanceof Blob ? value : String(value));
  }

  const response = await api.put(`/products/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
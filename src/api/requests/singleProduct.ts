import api from "../axios";

const getSingleProducts = async (id: string) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export default getSingleProducts;

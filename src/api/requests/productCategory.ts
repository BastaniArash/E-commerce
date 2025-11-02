import api from "../axios";

const getProductCategory = async (id: string | number) => {
  const response = await api.get(`/category/${id}`);
  return response.data;
};

export default getProductCategory;

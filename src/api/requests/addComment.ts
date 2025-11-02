import api from "../axios";

const addProductReview = async (productId, commentData) => {
  const response = await api.post(
    `/products/${productId}/reviews`,
    commentData
  );
  return response;
};
export default addProductReview;

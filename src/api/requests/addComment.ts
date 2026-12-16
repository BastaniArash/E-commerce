import api from "../axios";

const addProductReview = async (productId: string, commentData: { rating: string | number; comment: string }) => {
  const response = await api.post(
    `/products/${productId}/reviews`,
    commentData
  );
  return response;
};
export default addProductReview;

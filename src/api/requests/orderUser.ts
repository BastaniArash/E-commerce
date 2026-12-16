import api from '../axios';

export const getOrderUserAllMine = async () => {
  const response = await api.get('/orders/mine');
  return response.data;
};

export const getUserSingleOrder = async (id: string) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};


export const makeOrder = async (orderData: { orderItems: { _id: string; name: string; qty: number }[]; paymentMethod: string; shippingAddress: { address: string; city: string; postalCode: string } }) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};
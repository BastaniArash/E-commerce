import api from "../axios";

// دریافت تمام سفارش‌ها
export const getAllOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

// تغییر وضعیت به پرداخت شده
export const makeOrderPaid = async (orderId: string) => {
  const response = await api.put(`/orders/${orderId}/pay`, {});
  return response.data; 
};

// تغییر وضعیت به تحویل شده
export const makeOrderDelivered = async (orderId: string) => {
  const response = await api.put(`/orders/${orderId}/deliver`, {});
  return response.data; 
};

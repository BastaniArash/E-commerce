
import { useEffect, useState } from "react";
import UserSingleDetailsShop from "../components/UserSingleDetailsShop";
import { getUserSingleOrder } from "../api/requests/orderUser";

import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { makeOrderDelivered, makeOrderPaid } from "../api/requests/adminOrders";
import AdminCheckoutDetails from "../components/AdminCeckoutDtails";
// import type { OrderProps } from './OrdersTableRow';

interface OrderItem {
  name: string;
  qty: number;
  price: number;
  image: string;
  product: string;
  _id: string;
}

interface User {
  _id: string;
  username: string;
  email: string;
}

interface ShippingAddress {
  address: string;
  city: string;
  postalCode: string;
}

interface Order {
  _id: string;
  orderItems: OrderItem[];
  user: User;
  shippingAddress: ShippingAddress;
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const AdminSingleOrderPage = () => {
  const { orderId } = useParams();

  const [singleOrder, setSingleOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchSingleOrderMine = async () => {
      try {
        if (!orderId) {
          console.error("Order ID is undefined");
          return;
        }
        const data = await getUserSingleOrder(orderId);
        if (data && data._id) {
          setSingleOrder(data);
        } else {
          console.error("Data is not an array:", data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchSingleOrderMine();
  }, [orderId]);

  const handlePay = async () => {
    if (!singleOrder || singleOrder.isPaid) return;
    try {
      const updatedOrder = await makeOrderPaid(singleOrder._id);
      setSingleOrder(updatedOrder);
      toast.success("وضعیت پرداخت به پرداخت شده تغییر کرد ✅");
    } catch (error) {
      console.error("خطا در تغییر وضعیت پرداخت:", error);
      toast.error("خطا در تغییر وضعیت پرداخت ❌");
    }
  };

  const handleDelivere = async () => {
    if (!singleOrder || singleOrder.isDelivered) return;
    try {
      const updatedOrder = await makeOrderDelivered(singleOrder._id);
      setSingleOrder(updatedOrder);
      toast.success("وضعیت ارسال به ارسال شده تغییر کرد 🚚");
    } catch (error) {
      console.error("خطا در تغییر وضعیت تحویل:", error);
      toast.error("خطا در تغییر وضعیت ارسال ❌");
    }
  };

  if (!singleOrder)
    return <div className="text-center mt-10">در حال بارگذاری...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-row gap-20 mt-15 justify-center ">
      <div className=" w-2/3 h-[20%] border border-[var(--color-bg-dark-status-tape)] p-8 rounded-2xl ">
        <table className=" w-full text-sm text-gray-700 table-fixed  p-5 ">
          <thead className=" text-[var(--color-black)] dark:text-[var(--color-white)] border-b-1 border-[var(--color-bg-dark-status-tape)]">
            <tr className="  ">
              <th className="px-4 py-2 text-right">عکس</th>
              <th className="px-4 py-2 text-right">نام محصول</th>
              <th className="px-4 py-2 text-center">تعداد</th>
              <th className="px-4 py-2 text-left">قیمت</th>
              <th className="px-4 py-2 text-left">قیمت نهایی</th>
            </tr>
          </thead>
          <tbody>
            {singleOrder.orderItems.length > 0 ? (
              singleOrder.orderItems.map((item) => (
                <UserSingleDetailsShop
                  key={item._id}
                  image={
                    item.image
                      ? `${import.meta.env.VITE_APP_BASE_URL}/../uploads/${
                          item.image
                        }`
                      : "/path/to/fallback-image.jpg"
                  }
                  name={item.name}
                  quantity={item.qty}
                  price={Number(item.price)}
                />
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-4">
                  هیچ محصولی در سفارش وجود ندارد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="w-1/3">
        <AdminCheckoutDetails
          OrderNumber={singleOrder._id}
          name={singleOrder.user?.username || "کاربر ناشناس"}
          email={singleOrder.user?.email || "- - - -"}
          address={`${singleOrder.shippingAddress.city}-${singleOrder.shippingAddress.address}`}
          howToPay={singleOrder.isPaid ? `پرداخت شده` : `در انتظار پرداخت`}
          price={singleOrder.itemsPrice.toLocaleString()}
          tax={singleOrder.taxPrice.toLocaleString()}
          m={singleOrder.shippingPrice.toLocaleString()}
          finalPrice={singleOrder.totalPrice.toLocaleString()}
          isDelivered={singleOrder.isDelivered}
        />
        <div className="w-full mt-10 flex justify-start items-center gap-3">
          <button
            onClick={handleDelivere}
            disabled={singleOrder.isDelivered}
            className={`py-1.5 px-3 w-1/2 rounded-xl text-black ${
              singleOrder.isDelivered
                ? "bg-yellow-300 cursor-not-allowed"
                : "bg-yellow-300 hover:bg-yellow-500 cursor-pointer"
            }`}
          >
            تغییر وضعیت ارسال
          </button>
          <button
            onClick={handlePay}
            disabled={singleOrder.isPaid}
            className={`py-1.5 px-2.5 w-1/2 rounded-xl text-black ${
              singleOrder.isPaid
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-300 hover:bg-blue-500 cursor-pointer"
            }`}
          >
            تغییر وضعیت پرداخت
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSingleOrderPage;

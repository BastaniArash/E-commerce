import CheckoutDetails from "../components/CheckoutDetails";
import { useEffect, useState } from "react";
import UserSingleDetailsShop from "../components/UserSingleDetailsShop";
import { getUserSingleOrder } from "../api/requests/orderUser";
import { useParams } from "react-router-dom";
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

const UserSingleOrder = () => {
  const { id } = useParams();

  const [singleOrder, setSingleOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchSingleOrderMine = async () => {
      try {
        if (!id) {
          console.error("Order ID is undefined");
          return;
        }
        const data = await getUserSingleOrder(id);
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
  }, [id]);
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
        <CheckoutDetails
          OrderNumber={singleOrder._id}
          name={singleOrder.user.username}
          email={singleOrder.user.email}
          address={`${singleOrder.shippingAddress.city}-${singleOrder.shippingAddress.address}`}
          howToPay={singleOrder.isPaid ? `در انتظار پرداخت` : ` پرداخت آنلاین `}
          price={singleOrder.itemsPrice.toLocaleString()}
          tax={singleOrder.taxPrice.toLocaleString()}
          m={singleOrder.shippingPrice.toLocaleString()}
          finalPrice={singleOrder.totalPrice.toLocaleString()}
          isDelivered={singleOrder.isDelivered}
        />
      </div>
    </div>
  );
};

export default UserSingleOrder;

/////create by mohammad ariani asl///

import { Link } from 'react-router-dom';

export interface OrderItem {
  _id: string;
  name: string;
  qty: number;
  price: number;
  image: string;
}

export interface OrderProps {
  _id: string;
  user: {
    username: string;
    email: string;
  };
  shippingAddress: {
    city: string;
    address: string;
  };
  orderItems: OrderItem[];
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

const OrdersTableRow = ({ order }: { order: OrderProps }) => {
  const getPaymentStatusClasses = (status: string) => {
    switch (status) {
      case 'پرداخت شده':
        return 'bg-green-600 text-white text-[var(--color-black)]';
      case `پرداخت نشده`:
        return 'bg-[var(--color-notSent-button)] text-[var(--color-black)]';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getShippingStatusClasses = (status: string) => {
    switch (status) {
      case 'ارسال شده':
        return 'bg-[var(--color-success-button)]  text-[var(--color-black)]';
      case 'در حال آماده‌سازی':
        return 'bg-[var(--color-sending-button)]  text-[var(--color-black)]';
      default:
        return 'bg-[var(--color-sending-button)] text-[var(--color-black)]';
    }
  };

  return (
    <tr
      className="border-[var(--color-table-border)] transition-colors 
                 hover:bg-[var(--color-gray-card)] dark:hover:bg-gray-700"
    >
      {/* 🖼️ عکس محصول */}
      <td className="py-4 px-2">
        <img
          src={order.orderItems[0]?.image}
          alt={order.orderItems[0]?.name}
          className="w-12 h-12 object-cover rounded mx-auto"
        />
      </td>

      {/* 🏷️ نام محصول */}
      <td className="py-4 px-2 text-sm font-medium text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        {order.orderItems[0]?.name}
      </td>

      {/* 📅 تاریخ سفارش */}
      <td className="py-4 px-2 text-sm text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        {new Date(order.createdAt).toLocaleDateString('fa-IR')}
      </td>

      {/* 💰 قیمت نهایی */}
      <td className="py-4 px-2 text-sm font-semibold text-[var(--color-bg-dark)] dark:text-[var(--color-white)] text-[var(--color-black)]">
        {order.totalPrice.toLocaleString()} تومان
      </td>

      {/* 💳 وضعیت پرداخت */}
      <td className="py-4 px-2">
        <span
          className={`px-3 py-1 text-xs rounded-full inline-block text-[var(--color-black)] font-medium ${getPaymentStatusClasses(
            order.isPaid ? 'پرداخت شده' : `پرداخت نشده`
          )}`}
        >
          {order.isPaid ? 'پرداخت شده ✅' : 'در انتظار پرداخت ⏳'}
        </span>
      </td>

      {/* 🚚 وضعیت ارسال */}
      <td className="py-4 px-2 ">
        <span
          className={`px-3 py-1 text-xs rounded-full inline-block font-medium text-center  ${getShippingStatusClasses(
            order.isDelivered ? 'ارسال شده' : 'در حال آماده‌سازی '
          )}`}
        >
          {order.isDelivered ? 'ارسال شده 🚚' : 'در حال آماده‌سازی 📦'}
        </span>
      </td>

      {/* 🔍 دکمه جزئیات */}
      <td className="py-4 px-2">
        {/*  user/order/id */}
        <Link to={`/user/orders/${order._id}`}>
          <button className="bg-[var(--color-pink-secondry)]  hover:bg-[var(--button-primary)] hover:cursor-pointer text-[var(--color-white)]  text-xs font-semibold py-1 px-3 rounded-full transition-colors">
            جزئیات
          </button>
        </Link>
      </td>
    </tr>
  );
};

export default OrdersTableRow;

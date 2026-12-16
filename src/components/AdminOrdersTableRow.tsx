///create by mohammad ariani///
import { Link } from "react-router-dom";

const AdminOrdersTableRow = ({ order }: { order: { id: string | number; image: string; name: string; date: string; user: string; price: string | number; paymentStatus: string; shippingStatus: string } }) => {
  const getPaymentStatusClasses = (status: string) => {
    switch (status) {
      case "پرداخت شده":
        return "bg-green-600 text-white";
      case "پرداخت نشده":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getShippingStatusClasses = (status: string) => {
    switch (status) {
      case "در حال ارسال":
        return "bg-blue-600 text-white";
      case "ارسال شده":
        return "bg-green-600 text-white";
      case "ارسال نشده":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <tr
      className=" border-[var(--color-table-border)] transition-colors 
                   hover:bg-[var(--color-gray-card)] dark:hover:bg-gray-700"
    >
      <td className="py-4 px-2">
        <img
          src={order.image}
          alt={order.name}
          className="w-12 h-12 object-cover rounded mx-auto"
        />
      </td>

      <td className="py-4 px-2 text-sm font-medium text-[var(--color-text-main)] text-center">
        {order.name}
      </td>

      <td className="py-4 px-2 text-sm text-[var(--color-gray)] text-gray-500 dark:text-gray-400">
        {order.date}
      </td>

      <td className="py-4 px-2 text-sm text-[var(--color-text-main)]">
        {order.user}
      </td>

      <td className="py-4 px-2 text-sm font-semibold text-[var(--color-text-main)]">
        {order.price}
      </td>

      <td className="py-4 px-2">
        <span
          className={`px-3 py-1 text-xs rounded-full inline-block font-medium ${getPaymentStatusClasses(
            order.paymentStatus
          )}`}
        >
          {order.paymentStatus}
        </span>
      </td>

      <td className="py-4 px-2">
        <span
          className={`px-3 py-1 text-xs rounded-full inline-block font-medium ${getShippingStatusClasses(
            order.shippingStatus
          )}`}
        >
          {order.shippingStatus}
        </span>
      </td>

      <td className="py-4 px-2">
        <Link
          to={`/admin/orders/${order.id}`}
          className="bg-pink-600  hover:bg-pink-800 text-white text-xs font-semibold py-1 px-3 rounded-full transition-colors"
        >
          جزئیات
        </Link>
      </td>
    </tr>
  );
};

export default AdminOrdersTableRow;

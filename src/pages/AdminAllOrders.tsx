import AdminOrdersTableRow from "../components/AdminOrdersTableRow";
import toast from "react-hot-toast";
import { getAllOrders } from "../api/requests/adminOrders";
import { useEffect, useState } from "react";

interface OrderItem {
  name: string;
  image: string;
  qty: number;
  price: number;
  product: string;
  _id: string;
}

interface User {
  _id: string;
  username: string;
}

interface Order {
  _id: string;
  orderItems: OrderItem[];
  user: User | null;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

interface TableOrder {
  id: string;
  image: string;
  name: string;
  date: string;
  user: string;
  price: number;
  paymentStatus: string;
  shippingStatus: string;
}

export default function AdminAllOrders() {
  const [tableData, setTableData] = useState<TableOrder[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 9;

  useEffect(() => {
    const fetchAllOrders = async () => {
      try {
        const adminOrders: Order[] = await getAllOrders();
        const allOrders: TableOrder[] = adminOrders.map((order) => ({
          id: order._id,
          image: order.orderItems[0]?.image || "",
          name: order.orderItems[0]?.name || "محصول نامشخص",
          date: new Date(order.createdAt).toLocaleDateString("fa-IR"),
          user: order.user?.username || "کاربر ناشناس",
          price: order.totalPrice,
          paymentStatus: order.isPaid ? "پرداخت شده" : "پرداخت نشده",
          shippingStatus: order.isDelivered ? "ارسال شده" : "در حال ارسال",
        }));
        setTableData(allOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("خطا در بارگذاری سفارشات ⚠️");
      }
    };
    fetchAllOrders();
  }, []);

  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = tableData.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(tableData.length / ordersPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div
      className="min-h-screen p-8 "
      style={{
        backgroundColor: "var(--color-bg-page)",
        color: "var(--color-text-main)",
      }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div
          className="overflow-x-auto rounded-lg shadow-xl"
          style={{ backgroundColor: "var(--color-table-bg)" }}
        >
          <table className="w-full text-black dark:text-white text-center border-collapse table-fixed">
            <thead>
              <tr className="text-sm border-[var(--color-table-border)]">
                <th className="w-[60px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  عکس
                </th>
                <th className="w-[150px] py-3 px-2 font-medium text-center text-[var(--color-text-main)] break-words whitespace-normal">
                  نام محصول
                </th>
                <th className="w-[120px] py-3 px-2 font-medium dark:text-[var(--color-text-main)]">
                  تاریخ
                </th>
                <th className="w-[120px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  کاربر
                </th>
                <th className="w-[120px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  قیمت نهایی
                </th>
                <th className="w-[100px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  پرداخت
                </th>
                <th className="w-[100px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  ارسال
                </th>
                <th className="w-[100px] py-3 px-2 font-medium text-[var(--color-text-main)]">
                  عملیات
                </th>
              </tr>
            </thead>

            <tbody>
              {currentOrders.map((order) => (
                <AdminOrdersTableRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* 🔽 بخش pagination پایین جدول */}
      <div className="flex justify-center items-center mt-10 gap-5">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className={`px-3 py-1 rounded-md text-white ${
            currentPage === 1
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          قبلی
        </button>

        <span className="text-gray-600 dark:text-gray-200">
          صفحه {currentPage} از {totalPages}
        </span>

        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className={`px-3 py-1 rounded-md text-white ${
            currentPage === totalPages
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          بعدی
        </button>
      </div>
    </div>
  );
}

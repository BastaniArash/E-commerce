import { useEffect, useState } from "react";
import { FaDollarSign, FaShopify } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import REchartAdminDashbord from "../components/RechartsAdminDashbord";
import AdmainDashboardStatusCard from "../components/AdmainDashboardStatusCard";
import { getTotalSales } from "../api/requests/AdminDashboard";
import { getTotalCustomers } from "../api/requests/AdminDashboard";
import { getTotalOrders } from "../api/requests/AdminDashboard";
import toast from "react-hot-toast";

interface DashboardCardData {
  id: number;
  icon: SVGRectElement;
  title: string;
  data: number;
  word: string;
}
const AdminDashboard = () => {

  const[sales , setSales] = useState(null)
  const[customers , setCustomers] = useState(null)
  const[orders , setOrders] = useState(null)

  const admainDashboardCardDatas = [
    { id: 1, icon: <FaDollarSign />, title: "فروش کل", data: sales, word: "تومان" },
    { id: 2, icon: <FaUsers />, title: "مشتری ها", data: customers, word: "نفر" },
    { id: 3, icon: <FaShopify />, title: "سفارشات", data: orders, word: "ارسال" },
  ];

  useEffect(() => {
    const fetchAdminDashboard = async () => {
      try {
        const totalSalesRes = await getTotalSales();
        const totalCustomersRes = await getTotalCustomers();
        const totalOrdersRes = await getTotalOrders();
        
        setSales(totalSalesRes.totalSales);
        setCustomers(totalCustomersRes.length);
        setOrders(totalOrdersRes.length);
      } catch (error) {
        console.log("Error fetching totalSels",error);
        toast.error("خطا در دریافت اطلاعات ⚠️" )
        
      }
    }
    fetchAdminDashboard();

}, []);

  return (
    <div className=" flex flex-col items-center max-w-[1584px] mx-auto gap-20 mt-10">
      <div className="w-[75%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-25 p-4">
        {admainDashboardCardDatas.map((card) => (
          <AdmainDashboardStatusCard {...card} key={card.id} />
        ))}
      </div>
      <div className="  max-w-[1584px] w-full ">
        <REchartAdminDashbord />
      </div>
    </div>
  );
};

export default AdminDashboard;

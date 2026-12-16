import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useEffect, useState } from "react";
import { getTotalSalesByDate } from "../api/requests/AdminDashboard";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [chartData, setChartData] = useState<{ month: string; sale: number }[]>([]);

  useEffect(() => {
    const fetchAdminDashboard = async () => {
      try {
        const totalSalesByDateRes: { _id: string; totalSales: number }[] = await getTotalSalesByDate();

        const sortedData = totalSalesByDateRes
          .slice()
          .sort((a, b) => new Date(a._id).getTime() - new Date(b._id).getTime())
          .slice(-6)
          .map((item) => ({
            month: item._id,
            sale: Math.round(item.totalSales),
          }));

        setChartData(sortedData);
      } catch (error) {
        console.error("Error fetching dashboard:", error);
        toast.error("خطا در بارگذاری داشبورد ⚠️");
      }
    };

    fetchAdminDashboard();
  }, []);

  const dataMax = Math.max(...chartData.map((item) => item.sale), 0);

  return (
    <div className="w-full max-w-[1500px] mx-auto pr-9 py-6">
      <div className="w-full rounded-2xl p-6 h-[520px] bg-white dark:bg-gray-900 shadow-lg">
        <h3 className="text-secondary-light mb-4 text-lg font-bold text-right text-black dark:text-[var(--color-secondary-dark)]">
          نمودار فروش
        </h3>

        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} stroke="var(--color-gray)" />
            <XAxis dataKey="month" />
            <YAxis
              tickMargin={65}
              tick={{ dx: 10 }}
              domain={[0, Math.max(1, dataMax * 1.1)]}
              orientation="right"
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => val.toLocaleString()}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-gray)",
                color: "var(--color-gray-dark)",
              }}
              formatter={(value) => [`${value.toLocaleString()} تومان`, "فروش"]}
              cursor={{ fill: "rgba(233,30,99,0.1)" }}
            />
            <Bar
              dataKey="sale"
              fill="var(--button-primary)"
              radius={[8, 8, 0, 0]}
              barSize={100}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;

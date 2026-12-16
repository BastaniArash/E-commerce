import type { ReactNode } from "react";
type AdminDashboardCardProps = {
  id: number;
  icon: ReactNode;
  title: string;
  data: number | null;
  word: string;
};

const AdmainDashboardStatusCard = ({ icon, title, data , word }: AdminDashboardCardProps) => {
  return (
    <div className=" flex flex-col justify-between bg-white dark:text-white dark:bg-gray-900 h-[120px] p-3 rounded-md ">
      <div className="flex items-center  gap-2">
        <div className="bg-[var(--color-pink-secondry)]  size-10 flex items-center justify-center rounded-full text-2xl">{icon}</div>
        <div className="text-xl text-black dark:text-white">{title}</div>
      </div>

      <div className="text-left text-[var(--button-primary)] text-xl pl-2.5">{data ?? "—"} {word}</div>
    </div>
  );
};
export default AdmainDashboardStatusCard;

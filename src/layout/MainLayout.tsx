import { demoMode } from "../api/demoAdapter";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router";

function MainLayout() {
  return (
    <div className="flex">
      <Toaster position="top-right" />
      <div className="dark:bg-[var(--color-black)]">
        <Navbar />
      </div>
      <div className=" w-full min-h-screen  bg-[#EEEFF1] dark:bg-[var(--color-bg-dark)] dark:text-white">
        {demoMode && <aside role="note" className="bg-amber-100 px-4 py-2 text-sm text-amber-950">Portfolio demo · Sample data only · No real transactions</aside>}
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;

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
        {<Outlet />}
      </div>
    </div>
  );
}

export default MainLayout;

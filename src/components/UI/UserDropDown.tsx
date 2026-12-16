import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import toast from "react-hot-toast";
import { clearAuthSession } from "../../context/authSession";
import { logOutUser } from "../../api/requests/logout";
import { useFavContext } from "../../context/useFavContext";

export default function UserDropDown() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const {clearFav} = useFavContext();


  const menuItems = [
    { id: 1, title: "پروفایل", to: "/user/profile" },
    { id: 2, title: "سفارشات من", to: "/user/orders" },
    { id: 3, title: "خروج از حساب", to: "/login" },
  ];

  const handleDropDownClick = async (item: { id: number; title: string; to: string }) => {
    if (item.to !== "/login") return;
    try {
      await logOutUser();
      clearAuthSession();
      clearFav();
      toast.success("با موفقیت از حساب خود خارج شدید");
      navigate("/login", { replace: true });
    } catch {
      toast.error("خروج از حساب با مشکل مواجه شد");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center gap-1.5 text-[var(--color-black)] dark:text-[var(--color-white)] relative">
      {/* Dropdown Menu */}
      <div
        className={`w-[160px] dark:bg-[#111] rounded-xl border border-gray-700 p-3 text-[var(--color-black)] dark:text-[var(--color-white)] 
        transition-all duration-500 ease-in-out origin-bottom bg-[var(--color-gray-secondary)]
        ${
          isOpen
            ? "opacity-100 translate-y-0 scale-y-100"
            : "opacity-0 -translate-y-3 scale-y-0"
        } `}
      >
        <div
          className="flex flex-col space-y-1"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          aria-expanded={isOpen}
        >
          {menuItems.map((item) => (
            <Link
              key={item.id}
              onClick={(event) => {
                if (item.to === "/login") event.preventDefault();
                void handleDropDownClick(item);
                setIsOpen(false);
              }}
              to={item.to}
              className={`block text-right px-3 py-1.5 text-sm rounded-lg text-[var(--color-white)] transition-colors w-full ${
                location.pathname === item.to
                  ? "bg-pink-300 text-pink-900"
                  : "dark:hover:bg-gray-800 hover:bg-gray-500"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Dropdown Toggle */}
      <div
        className="flex items-center justify-between cursor-pointer select-none"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        aria-expanded={isOpen}
      >
        <span className="flex items-center justify-center gap-1 text-sm font-medium">
          کاربر
          {isOpen ? (
            <FaChevronUp size={12} className="text-gray-400" />
          ) : (
            <FaChevronDown size={12} className="text-gray-400" />
          )}
        </span>
      </div>
    </div>
  );
}

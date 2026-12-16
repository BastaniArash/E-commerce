import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import toast from "react-hot-toast"; 
import { clearAuthSession } from "../../context/authSession";
import { logOutUser } from "../../api/requests/logout";


export default function AdminDropDown() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { id: 1, title: "داشبورد", to: "/admin/dashboard" },
    { id: 2, title: "محصول جدید", to: "/admin/product-create" },
    { id: 3, title: "مدیریت کاربران", to: "/admin/users" },
    { id: 4, title: "سفارشات", to: "/admin/orders" },
    { id: 5, title: "محصولات", to: "/admin/allproduct" },
    { id: 6, title: "خروج از حساب", to: "/login" },
  ];

  const handleDropDownClick = async (item: { id: number; title: string; to: string }) => {
    if (item.to !== "/login") return;
    try {
      await logOutUser();
      clearAuthSession();
      toast.success("با موفقیت از حساب خود خارج شدید");
    } catch {
      toast.error("خروج از سرور تأیید نشد؛ دسترسی محلی بسته شد");
    } finally {
      clearAuthSession();
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="flex flex-col justify-center items-center gap-1.5  dark:text-white text-black relative">

      {/* Dropdown Menu */}
      <div
        className={`w-[160px] dark:bg-[#111] rounded-xl border border-gray-700 p-3 text-[var(--color-black)] dark:text-[var(--color-white)] 
        transition-all duration-500 ease-in-out origin-bottom bg-[var(--color-gray-secondary)]
        ${isOpen ? "opacity-100 translate-y-0 scale-y-100" : "opacity-0 -translate-y-3 scale-y-0"} `}
      >
        <div className="flex flex-col space-y-1"
        onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          aria-expanded={isOpen}
          >
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              onClick={(event) => {
                if (item.to === "/login") event.preventDefault();
                void handleDropDownClick(item);
                setIsOpen(false);
              }}
              className={`block text-right px-3 py-1.5 text-sm rounded-lg transition-colors w-full ${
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
          ادمین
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

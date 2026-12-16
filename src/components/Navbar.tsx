import { useState } from "react";
import { useAuthSession } from "../context/authSession";
import { FiHome, FiLogIn, FiShoppingCart } from "react-icons/fi";
import { CiShop } from "react-icons/ci";
import { FaHeart, FaUserPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import AdminDropDown from "../components/UI/AdminDropDown";
import UserDropDown from "../components/UI/UserDropDown";

export default function RightSidebar() {
  const [expanded, setExpanded] = useState(false);

  const session = useAuthSession();

  const navItemsTop = [
    { id: "/home", title: "صفحه اصلی", icon: <FiHome size={20} /> },
    { id: "products", title: "فروشگاه", icon: <CiShop size={23} /> },
    {
      id: "user/basket",
      title: "سبد خرید",
      icon: <FiShoppingCart size={20} />,
    },
    {
      id: "user/favorites",
      title: "علاقه مندی ها",
      icon: <FaHeart size={20} />,
    },
  ];

  const navItemsBottom = [
    { id: "login", title: "ورود", icon: <FiLogIn size={20} />, to: "/login" },
    {
      id: "register",
      title: "ثبت نام",
      icon: <FaUserPlus size={20} />,
      to: "/register",
    },
  ];

  return (
    <aside
      className={`fixed right-0 top-0 h-full z-50 flex flex-col items-stretch 
      bg-white/95 text-gray-800 backdrop-blur-md border-l border-gray-300 
      dark:bg-slate-900/80 dark:text-gray-200 dark:border-slate-700 
      transition-width duration-300 ease-in-out`}
      style={{ width: expanded ? "14rem" : "3.5rem" }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      aria-expanded={expanded}
    >
      {/* nav items */}
      <nav className="flex-1 overflow-auto py-3">
        <ul className="flex flex-col gap-1 px-1">
          {navItemsTop.map((it) => (
            <li key={it.id}>
              <NavLink
                type="button"
                onClick={() => setExpanded(false)}
                className={`w-full flex items-center gap-3 rounded-md px-2 py-2 
                hover:bg-gray-200 text-gray-800 
                dark:hover:bg-slate-800 dark:text-gray-200`}
                title={it.title}
                to={it.id}
              >
                <div className="flex items-center justify-center w-8 h-8">
                  {it.icon}
                </div>
                {expanded && <span className="text-sm">{it.title}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3">
        {session === "guest" && (
          <ul className="flex flex-col gap-1">
            {navItemsBottom.map((it) => (
              <li key={it.id}>
                <NavLink
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="w-full flex items-center gap-3 rounded-md py-2 
                  hover:bg-gray-200 text-gray-800 
                  dark:hover:bg-slate-800 dark:text-gray-200"
                  title={it.title}
                  to={it.to}
                >
                  <div className="flex items-center justify-center w-8 h-8">
                    {it.icon}
                  </div>
                  {expanded && <span className="text-sm">{it.title}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {session === "admin" && <AdminDropDown />}
        {session === "user" && <UserDropDown />}
      </div>
    </aside>
  );
}

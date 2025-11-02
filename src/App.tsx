import MainLayout from "./layout/MainLayout";
import { Route, Routes } from "react-router";
import HomePageUser from "./pages/HomePageUser";
import ShoppingProgress from "./pages/shoppingProgress";
import UserProfile from "./pages/UserProfile";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Register from "./pages/Register";
import UserShopPage from "./pages/UserShopPage";
import { UserCard } from "./pages/UserCart";
import FavoritePage from "./pages/FavoritePage";
import AdminUsersTable from "./pages/AdminUsersTable";
import UserOrders from "./pages/Userorders";
import AdminProductCreate from "./pages/AdminProductCreate";
import AdminAllOrders from "./pages/AdminAllOrders";
import UserCheckout from "./pages/UserCheckout";
import ProductPage from "./pages/ProductPage";
import AdminAllProducts from "./pages/AdminAllProducts";
import UserSingleOrder from "./pages/UserSingleOrder";
import AdminSingleOrderPage from "./pages/AdminSingleOrderPage";
import PrivateRoute from "./layout/PrivateRoute";
import NotFound from "./pages/NotFound";
import AdminEditProduct from "./pages/AdmineditProduct";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="home" element={<HomePageUser />} />
          <Route path="products" element={<UserShopPage />} />
          <Route path="products/:productId" element={<ProductPage />} />
          <Route path="user/basket" element={<PrivateRoute><UserCard /></PrivateRoute>} />
          <Route path="user/profile" element={<PrivateRoute><UserProfile /></PrivateRoute>} />
          <Route path="user/orders" element={<PrivateRoute><UserOrders /></PrivateRoute>} />
          <Route path="user/orders/:id" element={<PrivateRoute><UserSingleOrder /></PrivateRoute>} />
          <Route path="user/favorites" element={<PrivateRoute><FavoritePage /></PrivateRoute>} />
          <Route path="user/shopping-progress" element={<PrivateRoute><ShoppingProgress /></PrivateRoute>} />
          <Route path="user/checkout" element={<PrivateRoute><UserCheckout /></PrivateRoute>} />
          <Route path="admin/dashboard" element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
          <Route path="admin/product-create" element={<PrivateRoute adminOnly><AdminProductCreate /></PrivateRoute>} />
          <Route path="admin/users" element={<PrivateRoute adminOnly><AdminUsersTable /></PrivateRoute>} />
          <Route path="admin/orders" element={<PrivateRoute adminOnly><AdminAllOrders /></PrivateRoute>} />
          <Route path="admin/orders/:orderId" element={<PrivateRoute adminOnly><AdminSingleOrderPage /></PrivateRoute>} />
          <Route path="admin/allproduct" element={<PrivateRoute adminOnly><AdminAllProducts  /></PrivateRoute>} />
          <Route path="admin/allproduct/edit/:productId" element={<PrivateRoute adminOnly><AdminEditProduct  /></PrivateRoute>} />


          <Route path="not_found" element={<NotFound/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Route>
      </Routes>
    </>
  );
}
export default App;
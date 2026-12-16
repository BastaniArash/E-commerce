import { lazy, Suspense } from "react";
import MainLayout from "./layout/MainLayout";
import { Route, Routes } from "react-router";
const HomePageUser = lazy(() => import("./pages/HomePageUser"));
const ShoppingProgress = lazy(() => import("./pages/shoppingProgress"));
const UserProfile = lazy(() => import("./pages/UserProfile"));
const Login = lazy(() => import("./pages/Login"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const Register = lazy(() => import("./pages/Register"));
const UserShopPage = lazy(() => import("./pages/UserShopPage"));
const UserCard = lazy(() => import("./pages/UserCart").then(module => ({ default: module.UserCard })));
const FavoritePage = lazy(() => import("./pages/FavoritePage"));
const AdminUsersTable = lazy(() => import("./pages/AdminUsersTable"));
const UserOrders = lazy(() => import("./pages/Userorders"));
const AdminProductCreate = lazy(() => import("./pages/AdminProductCreate"));
const AdminAllOrders = lazy(() => import("./pages/AdminAllOrders"));
const UserCheckout = lazy(() => import("./pages/UserCheckout"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const AdminAllProducts = lazy(() => import("./pages/AdminAllProducts"));
const UserSingleOrder = lazy(() => import("./pages/UserSingleOrder"));
const AdminSingleOrderPage = lazy(() => import("./pages/AdminSingleOrderPage"));
import PrivateRoute from "./layout/PrivateRoute";
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminEditProduct = lazy(() => import("./pages/AdmineditProduct"));

function App() {
  return (
    <>
      <Suspense fallback={<div role="status" aria-live="polite" className="p-8 text-center">Loading page…</div>}>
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
      </Suspense>
    </>
  );
}
export default App;
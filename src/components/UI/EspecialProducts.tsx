// ✍️
import { useEffect, useState } from "react";
import { getAllProducts } from "../../api/requests/products";
import ProductCard from "../UI/ProductCard";

import toast from "react-hot-toast";
import Spinner from "./Spinner";
import { Navigate, Route, Routes } from "react-router-dom";
import UserShopPage from "../../pages/UserShopPage";
import Button from "./Button";
import { useFavContext } from "../../context/useFavContext";
const HomePageUserEspecialGrid = () => {
  const { fav, addToFav } = useFavContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        console.log(data);
        setProducts(data);
      } catch (error) {
        toast.error("خطا در دریافت محصول از سرور");
        console.error("products fetch Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-3 items-center justify-center h-screen text-white">
        <Spinner />
        <p className="text-gray-300 mt-2">در حال بارگذاری محصولات...</p>
      </div>
    );
  }

  const handleStoreClick = () => {
    <Routes>
      <Route path="products" element={<UserShopPage />} />;
    </Routes>;
  };
  return (
    <div className="mt-16 px-8 mb-16 pb-8 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] rounded-xl">
      <div className="flex justify-between gap-x-8">
        <h1 className="font-bold text-2xl text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          محصولات ویژه
        </h1>
        <Button
          to="/products"
          onClick={handleStoreClick}
          className="bg-[var(--button-primary)] text-[var(--color-bg-dark)] text-[var(--color-white) dark:text-[var(--color-white)] rounded-[1rem] px-[1.5rem] py-[0.5rem] text-[1rem] hover:bg-[var(--color-pink-secondry)] cursor-pointer"
        >
          فروشگاه
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-y-15 mt-4">
        {Array.isArray(products) &&
          products
            .slice(0, 4)
            .map((product: any) => {
              const isFavorite = fav?.some((item: any) => item._id === (product._id || product.id));
              
              return (
                <ProductCard
                  key={product._id || product.id}
                  productId={product._id || product.id}
                  productName={product.name}
                  productImg={product.image}
                  productPrice={product.price}
                  productIsFavorited={isFavorite || false}
                  onFavoriteClick={() => addToFav({
                    _id: product._id || product.id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    brand: product.brand,
                    description: product.description,
                    category: product.category
                  })}
                />
              );
            })}
        <div></div>
        {Array.isArray(products) &&
          products
            .slice(4, 6)
            .map((product: any) => {
              const isFavorite = fav?.some((item: any) => item._id === (product._id || product.id));
              
              return (
                <ProductCard
                  key={product._id || product.id}
                  productId={product._id || product.id}
                  productName={product.name}
                  productImg={product.image}
                  productPrice={product.price}
                  productIsFavorited={isFavorite || false}
                  onFavoriteClick={() => addToFav({
                    _id: product._id || product.id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    brand: product.brand,
                    description: product.description,
                    category: product.category
                  })}
                />
              );
            })}

        <div></div>
      </div>
    </div>
  );
};

export default HomePageUserEspecialGrid;

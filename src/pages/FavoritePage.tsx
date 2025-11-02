import { useEffect, useState } from "react";
import ProductCard from "../components/UI/ProductCard";
import { useFavContext } from "../context/useFavContext";
const FavoritePage = () => {
  const { fav, addToFav } = useFavContext();

  if (fav.length === 0) {
    return (
      <div className="flex justify-center items-center h-40 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)]">
        <p className="text-lg text-gray-500">محصول مورد علاقه‌ای یافت نشد</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-8 py-12 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)]">
      <h2 className="text-3xl font-bold mb-8"></h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* 6. Map over the filtered array to render ProductCard (Week 3 JS) */}
        {fav.map((product) => (
          <ProductCard
            key={product._id}
            productId={product._id}
            productName={product.name}
            productImg={product.image}
            productPrice={product.price}
            productIsFavorited={true}
            onFavoriteClick={() => addToFav(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritePage;

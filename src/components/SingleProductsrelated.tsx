import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import ProductCard from "./UI/ProductCard";
import getProductCategory from "../api/requests/productCategory";
import getSingleProducts from "../api/requests/singleProduct";
import { getAllProducts } from "../api/requests/products";

const SingleProductsRelated = ({ currentProductId }: { currentProductId: string }) => {
  const [currentCategory, setCurrentCategory] = useState("");
  const [allProduct, setAllProduct] = useState<Product[]>([]);
  useEffect(() => {
    const fetchCategoryFromProduct = async (productId: string) => {
      try {
        const productData = await getSingleProducts(productId);

        if (productData && productData.category) {
          const categoryData = await getProductCategory(productData.category);
          console.log("Category data:", categoryData.name);

          if (categoryData && categoryData.name) {
            setCurrentCategory(categoryData._id);
          }
        }
      } catch (err) {
        console.log("Error fetching category:", err);
        setCurrentCategory("دسته‌بندی نامشخص");
      }
    };
    const fetchAllProducts = async () => {
      try {
        const allproductdata = await getAllProducts();
        if (allproductdata) {
          setAllProduct(allproductdata);
        }
      } catch (err) {
        console.log("got err while fetching all product data", err);
      }
    };
    fetchAllProducts();

    if (currentProductId) {
      fetchCategoryFromProduct(currentProductId);
    }
  }, [currentProductId]);
  const filteredProductsByCategory = allProduct.filter(
    (item) =>
      (typeof item.category === 'string' ? item.category : item.category?._id) === currentCategory && item._id !== currentProductId
  );
  useEffect(() => {
    console.log("current prdct detail", currentCategory);
    console.log("all data detail", allProduct);
    if (!allProduct.length || !currentCategory) return;

    const filteredProductsByCategory = allProduct.filter(
      (item) =>
        (typeof item.category === 'string' ? item.category : item.category?._id) === currentCategory && item._id !== currentProductId
    );

    console.log("filtered data", filteredProductsByCategory);
  }, [currentCategory, allProduct, currentProductId]);

  return (
<div className="">
  <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
    {filteredProductsByCategory
      .slice(0, 5)
      .filter((product) => product._id !== currentProductId).length === 0 ? (
      <div className="text-center text-pink-600 bg-pink-100 dark:bg-pink-900/20 p-6 rounded-xl mt-4">
        محصول مرتبطی یافت نشد
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center">
        {filteredProductsByCategory
          .slice(0, 5)
          .filter((product) => product._id !== currentProductId)
          .map((product) => (
            <ProductCard
              key={product._id}
              productId={product._id}
              productName={product.name}
              productImg={product.image}
              productPrice={Number(product.price)}
              productIsFavorited={product.isFavorited ?? false}
            />
          ))}
      </div>
    )}
  </div>
</div>

  );
};

export default SingleProductsRelated;

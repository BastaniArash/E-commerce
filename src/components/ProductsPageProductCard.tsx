import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { useEffect, useState } from "react";
import getProductCategory from "../api/requests/productCategory";
import { useFavContext } from "../context/useFavContext";

type ProductCardProps = {
  image: string;
  title: string;
  brand: string;
  price: number | string;
  description: string;
  id: string;
  categoryId?: string;
};

const ProductsPageProductCard = ({
  id,
  image,
  title,
  brand,
  price,
  description,
  categoryId,
}: ProductCardProps) => {
  const [category, setCategory] = useState<{
    _id: string;
    name: string;
  } | null>(null);
  const { fav, addToFav } = useFavContext();

  const isFavorite = fav?.some((item) => item._id === id);

  useEffect(() => {
    async function fetchCategory() {
      if (!categoryId) { setCategory(null); return; }
      try {
        const data = await getProductCategory(categoryId);
        setCategory(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchCategory();
  }, [categoryId]);

  return (
    <Link
      to={`/products/${id}`}
      state={id}
      className=" rounded-lg shadow-sm overflow-hidden hover:shadow-md transition w-full h-fit"
    >
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-[200px] object-cover"
        />
        <span className="absolute bottom-2 right-2 bg-[var(--color-pink-secondry)] text-white text-xs px-2 py-1 rounded-full">
          {category?.name || "loading"}
        </span>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const product = {
              _id: id,
              name: title,
              image,
              price,
              brand,
              description,
              category: categoryId,
            };
            addToFav(product);
          }}
          className={`absolute top-2 right-2 transition ${
            isFavorite
              ? "text-red-500 hover:text-red-600"
              : "text-gray-400 hover:text-[var(--color-pink-secondry)]"
          }`}
        >
          <FiHeart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="dark:bg-[#2C2F39] dark:text-white p-3 bg-[var(--color-gray-card)] text-black flex flex-col justify-between min-h-[150px]">
        <div>
          <div className="flex flex-row-reverse items-center justify-between">
            <p className="text-[var(--color-pink-primary)] text-sm font-semibold mb-1">
              {price.toLocaleString()} تومان
            </p>
            <h3 className="text-[16px] font-semibold mb-1 truncate max-w-[220px]">{title}</h3>
          </div>
          <p className="dark:text-gray-300 text-sm line-clamp-2 leading-6">
            {description}
          </p>
        </div>

        <div className="flex flex-row-reverse items-center justify-between mt-3">
          <FaShoppingCart
            size={20}
            className="cursor-pointer text-white hover:text-pink-400 transition"
          />
          <button className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-4 py-1 rounded-md transition">
            مشاهده بیشتر
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductsPageProductCard;

// ✔️
// import { CiHeart } from 'react-icons/ci';
import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

interface ProductCardProps {
  productId: number | string;
  productName: string;
  productImg: string;
  productIsFavorited: boolean;
  productPrice: number;
  onFavoriteClick?: () => void;
}
const ProductCard = (props: ProductCardProps) => {
  const {
    productId,
    productName,
    productImg,
    productIsFavorited,
    productPrice,
    onFavoriteClick,
  } = props;

  const storageKey = `favorite-${productId}`;

  const [isFavorited, setIsFavorited] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved !== null ? saved === "true" : productIsFavorited;
  });

  const currentFavoriteState = onFavoriteClick
    ? productIsFavorited
    : isFavorited;

  const handleFavoriteToggle = () => {
    if (onFavoriteClick) {
      onFavoriteClick();
    } else {
      const newState = !isFavorited;
      setIsFavorited(newState);
      localStorage.setItem(storageKey, newState.toString());
    }
  };
  return (
    <Link
      to={`/products/${productId}`}
      className=" relative grid w-full max-w-[350px] my-3 h-[296px] gap-2 rounded-3xl cursor-pointer hover:shadow-lg hover:scale-101 transition-all duration-200 ease-in-out bg-[var(--color-white)] dark:bg-[var(--color-bg-dark)]"
    >
      {/*  size of image  */}
      <img
        className="w-full  h-[296px] mx-auto dark:bg-[var(] object-fit rounded-xl "
        src={productImg}
        alt={"photos of " + productName}
      />
      <div className="flex justify-between items-center ">
        <h3 className="text-[var(--color-bg-dark)] dark:text-[var(--color-white)] truncate max-w-[190px]">
          {productName}{" "}
        </h3>
        <p className="bg-[var(--color-pink-secondry)] rounded-xl text-[var(--color-bg-dark] dark:text-[(var(--color-white)] text-center py-1 px-2 my-1   ">
          {productPrice.toLocaleString()} تومان
        </p>
      </div>
      <p>
        <button
          onClick={(e) => {
            e.preventDefault();
            handleFavoriteToggle();
          }}
        >
          {currentFavoriteState ? (
            <FaHeart className=" absolute right-5 top-5 fill-[var(--color-pink-secondry)] cursor-pointer hover:fill-[var(--button-primary)] scale-125 hover:scale-105 transition-all duration-200 ease-in-out" />
          ) : (
            <FaHeart className="absolute right-5 top-5  fill-[var(--color-gray)] cursor-pointer hover:fill-[var(--button-primary)] scale-125  hover:scale-105 transition-all duration-200 ease-in-out" />
          )}
        </button>
      </p>
    </Link>
  );
};

export default ProductCard;

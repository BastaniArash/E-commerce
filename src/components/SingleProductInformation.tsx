import type { Product } from "../types/product";
import { useEffect, useState } from "react";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { BsInfoCircle, BsShopWindow } from "react-icons/bs";
import { FiShoppingCart } from "react-icons/fi";
import { CiShoppingBasket } from "react-icons/ci";
import getSingleProducts from "../api/requests/singleProduct";
import { FaHeart } from "react-icons/fa";
import getProductCategory from "../api/requests/productCategory";
import StarRating from "./UI/StarRating";
import { useFavContext } from "../context/useFavContext";
import { useCartContext } from "../context/useCartContext";
import { Link } from "react-router-dom";
type SingleProductInformationProps = {
  id: string;
};
const SingleProductInformation = ({ id }: SingleProductInformationProps) => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescreption] = useState("");
  const [quantity, setQuantity] = useState("");
  const [rating, setRating] = useState("");
  const [price, setPrice] = useState("");
  const [updatedAt, setupdatedAt] = useState("");
  const [category, setCategory] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [numReviews, setnumReviews] = useState("");
  const [brand, setBrand] = useState("");
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart, cart } = useCartContext();
  useEffect(() => {
    const fetchProduct = async (id: string) => {
      try {
        const data = await getSingleProducts(id);
        setProduct(data);
        setImage(data.image);
        setName(data.name);
        setDescreption(data.description);
        setQuantity(data.quantity);
        setRating(data.rating);
        setPrice(data.price);
        setupdatedAt(data.updatedAt);
        setnumReviews(data.numReviews);
        setCountInStock(data.countInStock);
        setCategory(data.category);
        try {
          const brand = await getProductCategory(data.category);
          setBrand(brand.name);
        } catch (err) {
          console.log("error happend", err);
        }
      } catch (err) {
        console.log("error happend", err);
      }
    };
    fetchProduct(id);
  }, [id]);

  const currentCartItem = cart?.find((item) => item._id === product?._id);
  const currentQuantityInCart = currentCartItem
    ? currentCartItem.orderedQuantity
    : 0;

  const handleCartSubmit = () => {
    if (product && Number.isFinite(Number(product.price))) addToCart({ ...product, price: Number(product.price) });
  };

  const { addToFav, fav } = useFavContext();

  const isInFav = fav.some((item) => item._id === product?._id);
  console.log(isInFav);

  const handleFavorites = () => {
    if (product) addToFav(product);
  };

  return (
    <div className="flex flex-col md:flex-row  items-center rounded-2xl p-6 md:p-10 gap-10 text-black dark:text-white">
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="bg-white rounded-2xl p-4">
          <img
            src={image}
            alt="MacBook Air M2"
            className="w-full max-w-[550px] max-h-[550px] object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-7 justify-center max-w-[660px] w-full md:w-1/2 ">
        <div className="flex items-center  justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold">{name}</h2>
          <button
            className="pl-5 text-gray-400 hover:text-pink-500 transition cursor-pointer"
            title="Add to favorites"
          >
            {isInFav ? (
              <FaHeart
                className="text-pink-500"
                size={22}
                onClick={() => handleFavorites()}
              />
            ) : (
              <FaRegHeart size={22} onClick={() => handleFavorites()} />
            )}
          </button>
        </div>

        <p className="text-black dark:text-white leading-relaxed ">
          {description}
        </p>

        <p className="text-4xl font-bold mt-4 text-black dark:text-white">
          {price.toLocaleString()} تومان
        </p>

        <div className="flex items-center justify-between max-w-[560px]  text-black dark:text-white mt-3 text-sm">
          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <FiShoppingCart />
              <span className="font-semibold">تعداد :</span> {quantity} عدد
            </p>
            <p className="flex items-center gap-2">
              <CiShoppingBasket />
              <span className="font-semibold">موجودی :</span> {countInStock}
            </p>
            <p className="flex items-center gap-2">
              <FaStar />
              <span className="font-semibold">امتیاز :</span> {Number(rating).toFixed(2)}
            </p>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <BsShopWindow />
              <span className="font-semibold">برند :</span> {brand}
            </p>
            <p className="flex items-center gap-2">
              <BsInfoCircle /> زمان بروز رسانی :{" "}
              {new Date(updatedAt).toLocaleDateString("fa-IR")}
            </p>
            <p className="flex items-center gap-2">
              <FaStar /> نظرات : {numReviews}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <StarRating rating={Math.ceil(Number(rating)) || 0} />
          <span className="text-gray-400 text-sm">{numReviews} نظر</span>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none">
            <span>{currentQuantityInCart}</span>
          </div>
          <button
            onClick={handleCartSubmit}
            className="bg-pink-600 hover:bg-pink-700 transition text-white px-6 py-2 rounded-xl font-medium"
          >
            افزودن به سبد خرید
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProductInformation;

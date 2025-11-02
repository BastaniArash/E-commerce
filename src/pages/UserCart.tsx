import { useState } from "react";
import CartItem from "../components/CartItem";
import Button from "../components/UI/Button";
import { useCartContext } from "../context/useCartContext";
import { Link } from "react-router-dom";
export const UserCard = () => {
  const { removeFromCart, cart, increaseQuantity, decreaseQuantity } =
    useCartContext();

  const handleIncrement = (id: string) => {
    increaseQuantity(id);
  };

  const handleDecrement = (id: string) => {
    decreaseQuantity(id);
  };

  const handleDelete = (id: string) => {
    removeFromCart(id);
  };

  const totalPrice = cart.reduce((accumulator, currentValue) => {
    return accumulator + currentValue.price * currentValue.orderedQuantity;
  }, 0);

  const totalCount = cart.reduce((acc, item) => acc + item.orderedQuantity, 0);

  const handleShopProggress = () => {};
  return (
    <div className="mt-[120px] mx-[285px]">
      <div className="flex flex-col gap-7">
        {cart.map((card) => (
          <CartItem
            key={card._id}
            cards={card}
            count={card.orderedQuantity}
            onIncrement={() => handleIncrement(card._id)}
            onDecrement={() => handleDecrement(card._id)}
            onDelete={() => handleDelete(card._id)}
          />
        ))}
      </div>
      <div className="flex flex-col mt-4 text-black dark:text-white">
        <div>تعداد : ({totalCount})</div>
        <div>قیمت : {totalPrice.toLocaleString()} تومان</div>
        <Link
          to={`/user/shopping-progress`}
          onClick={handleShopProggress}
          className=" text-[var(--color-white)] text-center bg-[var(--color-pink-secondry)] py-[8px] px-[32px] cursor-pointer w-[608px] rounded-full mt-2"
        >
          تکمیل خرید
        </Link>
      </div>
    </div>
  );
};

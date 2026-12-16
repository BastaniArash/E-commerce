import { isAxiosError } from "axios";
import { useState } from "react";
import ShoppingProgressTableRow from "./ShoppingProgressTableRow";
import Button from "./UI/Button";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/useCartContext";
import toast from "react-hot-toast";
import { makeOrder } from "../api/requests/orderUser";
const UserShoppingStep2 = ({ address, city, postcode }: { address: string; city: string; postcode: string }) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { cart, clearCart } = useCartContext();

  const shippingCost: number = 10000;
  const taxRate = 0.09; // 9% مالیات

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.orderedQuantity,
    0
  );
  const tax = Math.round(subtotal * taxRate);
  const totalPrice = subtotal + shippingCost + tax;

  const handleCompleteOrder = async () => {
    if (!cart || cart.length === 0) {
      toast.error("سبد خرید شما خالی است!");
      return;
    }

    // بررسی وجود اطلاعات آدرس
    if (!address || !city || !postcode) {
      toast.error("اطلاعات آدرس کامل نیست!");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = cart.map((item) => ({
        _id: item._id,
        name: item.name,
        qty: Number(item.orderedQuantity),
      }));

      const orderData = {
        orderItems,
        paymentMethod: "Cash",
        shippingAddress: {
          address,
          city,
          postalCode: postcode,
        },
      };


      await makeOrder(orderData);

      toast.success("سفارش با موفقیت ثبت شد!");

      clearCart();
      navigate("/user/orders");
    } catch (error) {
      console.error("❌ Error making order:", error);

      // بهتر handling کردن خطاها
      if (isAxiosError(error) && error.response) {
        const errorMessage = error.response.data?.message || "خطا در ثبت سفارش";
        toast.error(`مشکل: ${errorMessage}`);
      } else if (isAxiosError(error) && error.request) {
        toast.error("مشکل در ارتباط با سرور. لطفاً دوباره تلاش کنید.");
      } else {
        toast.error("مشکلی در ثبت سفارش پیش آمد!");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col  items-center gap-3 text-black dark:text-white">
      <div className="flex justify-center items-center gap-4 mt-[60px]">
        <div className="flex flex-col gap-3 items-center">
          <div className="text-[16px] text-green-500">خلاصه خرید</div>
          <div>✅</div>
        </div>
        <div className="h-0.5 w-[160px] bg-green-500"> </div>
        <div className="flex flex-col gap-3">
          <div className="text-[16px] text-green-500">آدرس</div>
          <div>✅</div>
        </div>
        <div className="h-0.5 w-[160px] bg-green-500"> </div>
        <div className="flex flex-col gap-3">
          <div className="text-[16px] text-green-500">ورود</div>
          <div>✅</div>
        </div>
      </div>

      <div className="flex justify-between w-[1536px] items-center my-[50px]">
        <table className=" w-full text-sm text-gray-700 table-fixed">
          <thead className="w-full text-gray-900 dark:text-white">
            <tr className="  w-full">
              <th className="px-4 py-2 text-right ">عکس</th>
              <th className="px-4 py-2 text-right">نام محصول</th>
              <th className="px-4 py-2 text-center">تعداد</th>
              <th className="px-4 py-2 text-left">قیمت</th>
              <th className="px-4 py-2 text-left">قیمت نهایی</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <ShoppingProgressTableRow
                key={item._id}
                image={item.image}
                name={item.name}
                quantity={item.orderedQuantity}
                price={item.price}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col w-[1536px] gap-4 ">
        <div>خلاصه خرید</div>
        <div className="flex bg-[#E6E8EB]  rounded-[8px] justify-between p-[20px] dark:bg-[#151515]">
          <div className="flex flex-col gap-3">
            <div>روش پرداخت</div>
            <p>روش: درگاه پرداخت پاسارگاد</p>
          </div>
          <div className="flex flex-col gap-3">
            <h2>آدرس دریافت</h2>
            <p>
              آدرس: {address}, {city}
            </p>
            <p>کد پستی: {postcode}</p>
          </div>
          <div className="flex  w-[20%]  flex-col gap-1.5">
            <div className="flex justify-between ">
              <div>قیمت محصولات:</div>
              <div>{subtotal.toLocaleString()} تومان</div>
            </div>

            <div className="flex justify-between">
              <div>هزینه ارسال:</div>
              <div>{shippingCost.toLocaleString()} تومان</div>
            </div>

            <div className="flex justify-between">
              <div>مالیات:</div>
              <div>{tax.toLocaleString()} تومان</div>
            </div>

            <div className="flex justify-between font-bold">
              <div>مبلغ نهایی:</div>
              <div>{totalPrice.toLocaleString()} تومان</div>
            </div>
          </div>
        </div>
        <Button
          className={`rounded-2xl h-[48px] text-white transition-colors ${
            isSubmitting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-pink-500 hover:bg-pink-600 cursor-pointer"
          }`}
          type="button"
          onClick={() => handleCompleteOrder()}
          disabled={isSubmitting}
        >
          {isSubmitting ? "در حال ثبت..." : "ثبت سفارش"}
        </Button>
      </div>
    </div>
  );
};
export default UserShoppingStep2;

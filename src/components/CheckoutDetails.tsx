import { NavLink } from 'react-router-dom';

interface Details {
  OrderNumber: string;
  name: string;
  email: string;
  address: string;
  howToPay: string;
  price: string;
  tax: string;
  m: string;
  finalPrice: string;
  isDelivered: boolean;
}
const CheckoutDetails = ({
  OrderNumber,
  name,
  email,
  address,
  howToPay,
  price,
  tax,
  m,
  finalPrice,
  isDelivered,
}: Details) => {
  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <h2 className="font-medium text-xl text-[var(--color-black)] dark:text-[var(--color-white)]">
          آدرس دریافت
        </h2>
        <div className="flex flex-col gap-4">
          <p className="text-[var(--button-primary)]  text-sm">
            شماره سفارش :{" "}
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">
              {OrderNumber}
            </span>
          </p>
          <p className="text-[var(--button-primary)]  text-sm">
            نام :{" "}
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">
              {name}
            </span>
          </p>
          <p className="text-[var(--button-primary)]  text-sm">
            ایمیل :{" "}
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">
              {email}
            </span>
          </p>
          <p className="text-[var(--button-primary)]  text-sm">
            آدرس :{" "}
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">
              {address}
            </span>
          </p>
          <p className="text-[var(--button-primary)]  text-sm">
            روش پرداخت :{" "}
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">
              {howToPay}
            </span>
          </p>
        </div>
      </div>
      <div
        className={`w-full py-2 px-2 rounded-md border dark:border-[#CED2D7] ${
          isDelivered
            ? "bg-[var(--color-success-button)]"
            : "bg-[var(--color-isDelivered-status)]"
        }`}
      >
        <p className="text-[var(--color-black)] dark:text-[var(--color-white)] text-center">
          {isDelivered ? "ارسال‌شده" : "ارسال‌نشده"}
        </p>
      </div>
      {/* 3 */}

      <div className="flex flex-col  gap-3">
        <h3 className="mb-4 text-[var(--color-black)] dark:text-[var(--color-white)] text-xl">
          خلاصه خرید
        </h3>
        <div className="flex justify-between">
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">
            قیمت محصولات :
          </p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
            {price} تومان
          </span>
        </div>
        <div className="flex justify-between">
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">
            هزینه ارسال :
          </p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
            {tax} تومان{" "}
          </span>
        </div>
        <div className="flex justify-between">
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">
            مالیات :
          </p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
            {m} تومان
          </span>
        </div>
        <div className="flex justify-between">
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">
            مبلغ نهایی :
          </p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
            {finalPrice} تومان
          </span>
        </div>
      </div>
      {/* 4 */}
      {/*  shopping progress step 2 I need to ask a question from mohammadReza and Arman to know what should I do here? */}

      <button className="w-full bg-[var(--color-pink-secondry)] hover:cursor-pointer hover:bg-[var(--button-primary)] rounded-full py-2 px-8">
        پرداخت
      </button>
    </div>
  );
};

export default CheckoutDetails;

import { type ChangeEvent } from "react";
import Input from "./UI/Input";
import { useCartContext } from "../context/useCartContext";

interface UserShoppingStep1Props {
  handleAddressChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleCityChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleCountryChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handlePostcodeChange: (e: ChangeEvent<HTMLInputElement>) => void;
  step: number;
  setStep: (step: number) => void;
  address: string;
  city: string;
  country: string;
  postcode: string;
}

const UserShoppingStep1 = ({
  handleAddressChange,
  handleCityChange,
  handleCountryChange,
  handlePostcodeChange,
  step,
  setStep,
  address,
  city,
  country,
  postcode,
}: UserShoppingStep1Props) => {
  const { setCheckoutInfo } = useCartContext();

  const handleStep = (e: React.FormEvent) => {
    e.preventDefault();

    if (!address || !city || !country || !postcode) {
      alert("لطفاً تمام فیلدها را پر کنید");
      return;
    }

    setCheckoutInfo({
      address,
      city,
      country,
      postcode,
      paymentMethod: "درگاه پرداخت پاسارگاد",
    });

    setStep(2);
  };
  return (
    <div className="flex flex-col gap-30 items-center h-screen justify-center">
      <div className="flex justify-center items-center gap-4">
        <div className="flex flex-col gap-2">
          <div className="text-[16px]">خلاصه خرید</div>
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

      <div className=" flex flex-col  ">
        <div className=""></div>
        <form className="flex flex-col gap-4 w-[640px]" onSubmit={handleStep}>
          <h2 className="font-semibold">خرید</h2>
          <Input
            label="آدرس"
            name="address"
            value={address}
            onChange={handleAddressChange}
            placeholder="آدرس را وارد کنید"
            required
          />
          <Input
            className="dark:bg-[#141516] dark:text-white"
            label="شهر"
            name="city"
            value={city}
            onChange={handleCityChange}
            placeholder="شهر را وارد کنید"
            required
          />
          <Input
            label="کشور"
            name="country"
            value={country}
            onChange={handleCountryChange}
            placeholder="کشور را وارد کنید"
            required
          />
          <Input
            label="کدپستی"
            name="postcode"
            value={postcode}
            onChange={handlePostcodeChange}
            placeholder="کدپستی را وارد کنید"
            required
          />
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-[#999FA6]">روش پرداخت</p>
            </div>
            <div className="flex gap-2">
              <input type="radio" className="accent-pink-600" />
              <p className="text-black dark:text-white">درگاه پرداخت پاسارگاد</p>
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#DB2777] rounded-4xl h-[48px] cursor-pointer text-white hover:bg-[#BE185D] transition-colors"
          >
            ادامه
          </button>
        </form>
      </div>
    </div>
  );
};
export default UserShoppingStep1;

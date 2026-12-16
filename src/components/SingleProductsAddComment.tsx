import TextArea from "./UI/TextArea";
import addProductReview from "../api/requests/addComment";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function SingleProductsAddComment({ currentProductId }: { currentProductId: string }) {
  const {
    register,
    handleSubmit,
    reset,
    control,
  } = useForm<{ rating: string; comment: string }>();
  const id = currentProductId;

  const onSubmit = async (data: { rating: string; comment: string }) => {
    const res = await addProductReview(id, {
      rating: data.rating,
      comment: data.comment,
    });

    if(res.status === 201){
      toast.success("نظر شما با موفقیت ثبت شد")
      reset()
    }else {
      toast.error("خطایی در ارسال نظر رخ داد")
    }
    
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-#EEEFF1 text-gray-100 p-6 rounded-lg max-w-3xl mx-auto flex flex-col gap-4 w-full"
    >
      <div className="flex flex-col gap-2">
        <label className="text-black dark:text-white mb-1.5">امتیاز</label>
        <select
          {...register("rating", { required: "لطفا امتیاز را وارد کنید" })}
          className="bg-[#FFFFFF] dark:bg-[var(--color-gray-textArea)] dark:text-white  rounded-md p-2 text-[#99A1AF] border border-[var(--color-gray-card)] focus:outline-none focus:border-pink-500"
        >
          <option value="">انتخاب امتیاز</option>
          <option value="1">۱</option>
          <option value="2">۲</option>
          <option value="3">۳</option>
          <option value="4">۴</option>
          <option value="5">۵</option>
        </select>
      </div>

      <Controller
        name="comment"
        control={control}
        rules={{ required: "لطفا نظر خود را وارد کنید" }}
        render={({ field }) => (
          <TextArea
            label="نظر"
            placeholder="نظر خود را وارد نمایید"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <button
        type="submit"
        className="bg-pink-600 hover:bg-pink-700 text-white text-[14px] rounded-md py-2 px-4 mt-2 transition-all max-w-[93px] max-h-[40px]"
      >
        ثبت نظر
      </button>
    </form>
  );
}

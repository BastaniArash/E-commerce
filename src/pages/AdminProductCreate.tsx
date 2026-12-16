import { useState, type ChangeEvent } from "react";
import { toast } from "react-hot-toast";
import { useForm, type FieldErrors } from "react-hook-form";
import { createProduct, uploadimage } from "../api/requests/AdminCreateProduct";
import { allCategories } from "../api/requests/getAllCategories";
import {useEffect } from "react";


type FormData = {
  name: string;
  price: number;
  category: string;
  description: string;
  quantity: number;
  balance: string;
};

type Category = {
  _id: string;
  name: string;
};



const AdminProductCreate = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);


 useEffect(() => {
  const fetchCategories = async () => {
    try {
      const data = await allCategories(); // استفاده از axios instance
      setCategories(data);
    } catch (error) {
      console.error("خطا در دریافت دسته‌بندی‌ها:", error);
      toast.error("❌ خطا در دریافت دسته‌بندی‌ها");
    }
  };
  fetchCategories();
}, []);






  const {
    register,
    reset,
    handleSubmit,
    
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {    

    try {
      if (!selectedFile) {
        toast.error("لطفاً عکس محصول را انتخاب کنید");
        return;
      }

      const uploadResponse = await uploadimage(selectedFile);
      const imageName = uploadResponse.image;
      

      const productData = {
        name: data.name,
        price: Number(data.price),
        category: data.category,
        description: data.description,
        quantity: Number(data.quantity),
        image: imageName,
      };

    


     const createProductRespanse = await createProduct(productData);
     
     
      if (createProductRespanse) {
      toast.success("✅ محصول با موفقیت ساخته شد!")
      reset();
      setSelectedFile(null);
      setImagePreview(null);
     }
      
   

    } catch (error) {
      console.error(error);
      toast.error("❌ خطایی در ساخت محصول رخ داد");
    }
  };




  const onError = (errors: FieldErrors<FormData>) => {
    const errorMessages = Object.values(errors);
    errorMessages.forEach((error) => {
      if (error?.message) toast.error(error.message);
    });
  };




  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (!file) return;
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onload = () => setImagePreview(typeof reader.result === "string" ? reader.result : null);
    reader.readAsDataURL(file);
    
  };




  return (
    <form
      className="flex flex-col items-center justify-center py-12"
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <div className="flex flex-col w-[50%] justify-center gap-4">
        <div className="font-semibold text-black dark:text-white">
          محصول جدید
        </div>
        {imagePreview ? (
          <div className="flex items-center justify-center">
            <div className="relative">
              <div
                onClick={() => setImagePreview(null)}
                className="bg-red-600 absolute top-2 right-2 flex items-center justify-center w-[28px] h-[28px] cursor-pointer"
              >
                X
              </div>
              <img className="w-[800px] h-[480px]" src={imagePreview} alt="" />
            </div>
          </div>
        ) : (
          <label className="relative flex items-center justify-center border-2 border-dashed w-full border-gray-300 rounded-lg bg-white h-32 cursor-pointer hover:border-gray-400 transition">
            <p className="text-gray-500 pointer-events-none">آپلود عکس</p>
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>
        )}

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-black dark:text-white">نام</label>
          <input
            {...register("name", { required: "نام محصول را وارد کنید" })}
            placeholder="نام محصول را وارد کنید"
            className=" p-2 bg-white text-bl border border-[#E5E7EB] text-[#58616C] w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
            type="text"
          />
        </div>
        <div className="flex gap-7 w-full">
          <div className="flex flex-col w-full gap-3">
            <label className="font-semibold text-black dark:text-white">قیمت</label>
            <input
              {...register("price", { required: "قیمت را وارد کنید" })}
              className="p-2  bg-white border border-[#E5E7EB] text-[#58616C] w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
              placeholder="قیمت محصول را وارد کنید"
              type="text"
            ></input>
          </div>



                  <div className="flex flex-col w-full gap-3">
          <label className="font-semibold text-black dark:text-white">دسته‌بندی</label>
          <select
            {...register("category", { required: "دسته‌بندی را انتخاب کنید" })}
            className="p-2 bg-white border border-[#E5E7EB] text-[#58616C] w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
          >
            <option value="">یک دسته‌بندی انتخاب کنید</option>
             {categories?.map((cat) => (
           <option key={cat._id} value={cat._id}>
                  {cat.name}
           </option>
        ))}
          </select>
        </div>





        </div>
        <div className="flex flex-col gap-3">
          <label className="font-semibold text-black dark:text-white">توضیحات</label>
          <textarea
            {...register("description", {
              required: "توضیحات محصول را وارد کنید",
            })}
            className="h-[143px] border bg-white border-[#E5E7EB] text-[#58616C] rounded-[8px] p-2"
            placeholder="توضیحات محصول را وارد کنید"
          ></textarea>
        </div>
        <div className="flex w-full gap-3">
          <div className="flex flex-col w-full gap-3">
            <label className="font-semibold text-black dark:text-white">
              تعداد قابل خرید
            </label>
            <input
              {...register("quantity", {
                required: "تعداد قابل خرید را وارد کنید",
              })}
              className="p-2  bg-white border border-[#E5E7EB] text-[#58616C] w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
              type="number"
              placeholder="تعداد خرید را وارد کنید"
            ></input>
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="font-semibold text-black dark:text-white">موجودی</label>
            <input
              className="p-2  bg-white border border-[#E5E7EB] text-[#58616C] w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
              type="number"
              placeholder="موجودی"
            ></input>
          </div>
        </div>
        <div>
          <button className="bg-[#DB2777] rounded-[8px] p-2 text-white">
            ساخت محصول جدید
          </button>
        </div>
      </div>
    </form>
  );
};

export default AdminProductCreate;

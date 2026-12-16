import getProductCategory from "../api/requests/productCategory";
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import getSingleProducts from '../api/requests/singleProduct';
import { uploadimage } from '../api/requests/AdminCreateProduct';
import { deleteProduct, updateProduct } from '../api/requests/AdminProductAction';
import { allCategories } from '../api/requests/getAllCategories';

interface ProductFormData {
  name: string;
  price: number;
  category: string;
  description: string;
  quantity: number;
  balance: number;
}

interface Category {
  _id: string;
  name: string;
}

export default function AdminEditProduct() {
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalImage, setOriginalImage] = useState<string>('');
  const [isImageChanged, setIsImageChanged] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const { productId } = useParams<{ productId: string }>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: {
      name: '',
      price: 0,
      category: '',
      description: '',
      quantity: 0,
      balance: 0,
    },
  });

  // ✅ تابع برای استخراج نام فایل از URL کامل
  const extractFileName = (url: string): string => {
    console.log('🔧 [extractFileName] Input URL:', url);

    // اگر URL کامل است، فقط نام فایل رو بگیر
    if (url.includes('http')) {
      const parts = url.split('/');
      const fileName = parts[parts.length - 1];
      console.log('🔧 [extractFileName] Extracted fileName:', fileName);
      return fileName;
    }

    console.log('🔧 [extractFileName] Already a fileName:', url);
    return url;
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!productId) {
        setLoading(false);
        return;
      }

      try {
        // دریافت اطلاعات محصول
        const data = await getSingleProducts(productId);
        if (!data) return;

        console.log('🔵 [useEffect] Data received from server:', data);
        console.log('🔵 [useEffect] Image URL from server:', data.image);

        // ذخیره عکس اصلی
        setOriginalImage(data.image);
        setImagePreview(data.image);
        setIsImageChanged(false);

        console.log('🔵 [useEffect] originalImage set to:', data.image);

        // دریافت دسته‌بندی محصول
        let categoryId = data.category;
        try {
          const category = await getProductCategory(data.category);
          categoryId = category?._id || data.category;
        } catch {
          categoryId = data.category;
        }

        // دریافت همه دسته‌بندی‌ها
        const allCatRes = await allCategories();
        setCategories(allCatRes || []);

        // پر کردن فرم
        reset({
          name: data.name,
          price: data.price,
          category: categoryId,
          description: data.description,
          quantity: data.quantity,
          balance: data.balance,
        });
      } catch (err) {
        console.error('❌ [useEffect] Error fetching product:', err);
        toast.error('خطا در دریافت اطلاعات محصول ⚠️');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId, reset]);

  const onSubmit = async (data: ProductFormData) => {
    if (!productId) {
      toast.error('شناسه محصول یافت نشد');
      return;
    }

    try {
      console.log('🟢 [onSubmit] Starting submit...');
      console.log('🟢 [onSubmit] isImageChanged:', isImageChanged);
      console.log('🟢 [onSubmit] selectedFile:', selectedFile);
      console.log('🟢 [onSubmit] originalImage:', originalImage);

      const dataToUpdate: Record<string, string | number | Blob> = { ...data };

      // فقط اگر کاربر عکس جدید انتخاب کرده باشد، آپلود کن
      if (isImageChanged && selectedFile instanceof File) {
        console.log('🟡 [onSubmit] Image changed! Uploading new image...');

        const uploadRes = await uploadimage(selectedFile);
        console.log('🟡 [onSubmit] Upload response:', uploadRes);

        const imageUrl = uploadRes?.image || uploadRes?.url || uploadRes;
        console.log('🟡 [onSubmit] Extracted imageUrl:', imageUrl);

        // ✅ استخراج نام فایل
        dataToUpdate.image = extractFileName(imageUrl);
      } else {
        console.log('🟣 [onSubmit] Image NOT changed! Using original image...');
        console.log('🟣 [onSubmit] Original image URL:', originalImage);

        // ✅ استخراج نام فایل از URL اصلی
        dataToUpdate.image = extractFileName(originalImage);
      }

      console.log('🔴 [onSubmit] Final dataToUpdate:', dataToUpdate);
      console.log('🔴 [onSubmit] Final image to be sent:', dataToUpdate.image);

      const updateRes = await updateProduct(productId, dataToUpdate);
      console.log('✅ [onSubmit] Update response:', updateRes);

      if (updateRes) {
        toast.success('محصول با موفقیت آپدیت شد ✅');
        navigate('/admin/allproduct');
      } else {
        toast.error('خطا در آپدیت محصول ❌');
      }
    } catch (err) {
      console.error('❌ [onSubmit] Error:', err);
      toast.error('خطا در آپلود یا بروزرسانی محصول ⚠️');
    }
  };

  const onError = () => {
    Object.values(errors).forEach((error) => {
      if (error?.message) {
        toast.error(error.message);
      }
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log('🟠 [handleImageChange] New image selected:', file.name);

    // علامت‌گذاری که عکس تغییر کرده
    setSelectedFile(file);
    setIsImageChanged(true);

    console.log('🟠 [handleImageChange] isImageChanged set to: true');

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        console.log('🟠 [handleImageChange] Preview set');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    console.log('🟤 [handleRemoveImage] Image removed by user');
    console.log('🟤 [handleRemoveImage] Reverting to original image:', originalImage);

    // وقتی کاربر عکس رو حذف میکنه
    setImagePreview(null);
    setSelectedFile(null);
    setIsImageChanged(false);

    console.log('🟤 [handleRemoveImage] isImageChanged set to: false');
  };

  const handleDeleteProduct = async () => {
    if (!productId) {
      toast.error('شناسه محصول یافت نشد');
      return;
    }

    try {
      const res = await deleteProduct(productId);
      console.log('🗑️ [handleDeleteProduct] Delete response:', res);

      if (res.status === 200) {
        toast.success('محصول با موفقیت پاک شد');
        setTimeout(() => {
          navigate('/admin/allproduct');
        }, 2500);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'خطا در حذف محصول';
      toast.error(errorMessage);
      console.error('❌ [handleDeleteProduct] Error:', error);
    }
  };

  const handleCancelClick = () => {
    toast.success('لغو بروز رسانی');
    setTimeout(() => {
      navigate('/admin/allproduct');
    }, 50);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-300">
        در حال بارگذاری اطلاعات محصول...
      </div>
    );
  }

  return (
    <form
      className="flex flex-col min-h-screen items-center justify-center py-5"
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <div className="flex flex-col w-[50%] justify-center gap-5">
        <div className="font-semibold text-black dark:text-white">ویرایش محصول</div>

        {imagePreview ? (
          <div className="flex items-center justify-center">
            <div className="relative">
              <div
                onClick={handleRemoveImage}
                className="bg-red-600 absolute top-2 right-2 flex items-center justify-center w-[28px] h-[28px] cursor-pointer text-white font-bold rounded"
              >
                ×
              </div>
              <img
                className="w-[800px] h-[480px] object-contain rounded-lg"
                src={imagePreview}
                alt="Preview"
              />
            </div>
          </div>
        ) : (
          <label className="relative flex items-center justify-center border-2 border-dashed w-full border-gray-500 rounded-lg h-32 cursor-pointer hover:border-gray-400 transition">
            <p className="text-gray-500 pointer-events-none">آپلود عکس</p>
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>
        )}

        <div className="flex flex-col gap-2">
          <label className="text-black dark:text-white">نام</label>
          <input
            {...register('name', { required: 'نام محصول را وارد کنید' })}
            placeholder="نام محصول را وارد کنید"
            className="p-2 border  rounded  border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            type="text"
          />
        </div>

        <div className="flex gap-7 w-full">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">قیمت</label>
            <input
              {...register('price', { required: 'قیمت را وارد کنید' })}
              className="p-2 border  rounded  border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
              placeholder="قیمت محصول را وارد کنید"
              type="number"
            />
          </div>

          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">دسته‌بندی / برند</label>
            <select
              {...register('category', { required: 'دسته‌بندی را وارد کنید' })}
              className="  p-2 border  rounded  border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            >
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-black dark:text-white">توضیحات</label>
          <textarea
            {...register('description', {
              required: 'توضیحات محصول را وارد کنید',
            })}
            className="h-[143px] border  rounded p-2   border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            placeholder="توضیحات محصول را وارد کنید"
          />
        </div>

        <div className="flex w-full gap-3">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">تعداد قابل خرید</label>
            <input
              {...register('quantity', {
                required: 'تعداد قابل خرید را وارد کنید',
              })}
              className="p-2 border  rounded  border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
              type="number"
              placeholder="تعداد خرید را وارد کنید"
            />
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">موجودی</label>
            <input
              {...register('quantity', {})}
              className="p-2 border  rounded  border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
              type="number"
              placeholder="موجودی"
            />
          </div>
        </div>

        <div className="flex gap-4 justify-items-start">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 p-1.5 cursor-pointer ml-2 text-white rounded-lg py-2 transition"
          >
            بروزرسانی محصول
          </button>
          <button
            type="button"
            onClick={handleDeleteProduct}
            className="bg-red-500 hover:bg-red-600 p-1.5 cursor-pointer text-white rounded-lg py-2 transition"
          >
            حذف محصول
          </button>
          <button
            type="button"
            onClick={handleCancelClick}
            className="bg-[var(--color-gray-secondary)] hover:bg-[var(--color-gray)] p-1.5 cursor-pointer text-white rounded-lg py-2 transition"
          >
            انصراف
          </button>
        </div>
      </div>
    </form>
  );
}

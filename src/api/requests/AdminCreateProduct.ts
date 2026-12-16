import api from "../axios";
import toast from "react-hot-toast";

export const uploadimage = async (file: File) => {
    const formData = new FormData();
    formData.append("image",file)
    
try {
    const response = await api.post(`/upload`, formData, {
        headers: {
            "content-type" : "multipart/form-data",
        },
});
return response.data
    
} catch (error) {
    console.log("Error uploding img",error);
        toast.error("خطا در بارگزاری تصویر ⚠️" )
}
};

export const createProduct = async (productData: {
  name: string;
  price: number;
  category: string;
  description: string;
  quantity: number;
  image: string;
}) => {
  try {
    const response = await api.post("/products", productData, {
      headers: {
        "Content-Type": "multipart/form-data", 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    toast.error("خطا در ساخت محصول ⚠️");
    throw error;
  }
};


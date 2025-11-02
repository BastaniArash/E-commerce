import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AdminProductCard from "../components/AdminProductCard";
import { getAllProductsPagination } from "../api/requests/products";

interface Product {
  _id: string;
  image: string;
  title: string;
  brand: string;
  price: string;
  description: string;
  date: string;
}

const AdminAllProducts: React.FC = () => {

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);
  const [size] = useState<number>(6);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getAllProductsPagination(size, page);

        if (!data || !data.products) {
          throw new Error("داده‌ای یافت نشد");
        }

        setProducts(data.products);
        setTotalPages(data.total || 1);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("خطا در دریافت محصولات!");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, size]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center mt-10">
      <div className="grid grid-cols-2 gap-9 w-[90%] max-w-7xl mx-auto">
        {products.map((product) => (
          <div key={product._id}>
            <AdminProductCard
              image={product.image}
              _id={product._id}
              name={product.name}
              price={product.price}
              description={product.description}
              date={product.date}
              brand={product.brand}
            />
          </div>
        ))}
      </div>

      {/* 📄 pagination */}
      <div className="flex items-center justify-center gap-3 mt-20 mb-10">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className={`px-4 py-2 rounded-md border transition-all duration-200 ${
            page === 1
              ? "text-gray-500 border-gray-600 cursor-not-allowed"
              : "border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white"
          }`}
        >
          قبلی
        </button>

        <div className="flex gap-2">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                className={`w-9 h-9 rounded-md text-sm font-medium transition-all duration-200 ${
                  page === pageNumber
                    ? "bg-pink-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className={`px-4 py-2 rounded-md border transition-all duration-200 ${
            page === totalPages
              ? "text-gray-500 border-gray-600 cursor-not-allowed"
              : "border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white"
          }`}
        >
          بعدی
        </button>
      </div>
    </div>
  );
};

export default AdminAllProducts;

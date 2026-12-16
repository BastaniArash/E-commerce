import { useState, useEffect } from "react";
import FilterUserShop from "../components/FilterUserShop";
import ProductsPageProductCard from "../components/ProductsPageProductCard";
import { getAllProductsPagination } from "../api/requests/products";
import HandlePagePagination from "../components/handlePagePagination";
import { getListCategory } from "../api/requests/filter";
import Input from "../components/UI/Input";
import type { Product, Category } from "../types/product";

export default function UserShopPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [price, setPrice] = useState("");
  const [filterOption, setFilterOption] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const size = 6;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProductsPagination(1000, 1);
        setProducts(data.products);
        setFilteredProducts(data.products);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    async function fetchFilterOption() {
      try {
        const data = await getListCategory();
        setFilterOption(data);
      } catch (err) {
        console.log("Error fetching filter options:", err);
      }
    }
    fetchFilterOption();
  }, []);

  const applyFilters = () => {
    let result = products;

    if (selectedCategories.length > 0) {
      result = result.filter((item) => {
        const categoryId =
          typeof item.category === "string" ? item.category : item.category?._id ?? item.category?.id;
        return categoryId !== undefined && selectedCategories.includes(categoryId);
      });
    }

    if (price) {
      const priceValue = Number(price);
      result = result.filter((item) => Number(item.price) <= priceValue);
    }

    setFilteredProducts(result);
    setPage(1);
  };

  const resetFilters = () => {
    setPrice("");
    setSelectedCategories([]);
    setFilteredProducts(products);
    setPage(1);
  };

  const totalPages = Math.ceil(filteredProducts.length / size);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * size,
    page * size
  );

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center gap-4 p-4">
      <div className="bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] mt-4 flex flex-col gap-3 items-center w-full lg:w-64 shrink-0 p-4 rounded-xl ">
        <div className="w-[90%] flex flex-col gap-2">
          <div className="mt-4 px-2 py-3 rounded-full bg-[var(--color-white)] dark:bg-[var(--color-black)]">
            <p className="text-center text-black dark:text-[var(--color-white)]">
              فیلتر برند
            </p>
          </div>
        </div>

        <div className="w-full max-h-64 overflow-auto">
          {filterOption.map((filter) => (
            <FilterUserShop
              key={filter._id}
              filterId={filter._id}
              brand={filter.name}
              onCategoryChange={handleCategoryChange}
              isChecked={selectedCategories.includes(filter._id)}
            />
          ))}
        </div>

        <div className="w-[90%]">
          <div className="mt-4 px-2 py-3 rounded-full bg-[var(--color-white)] dark:bg-[var(--color-black)]">
            <p className="text-center text-black dark:text-[var(--color-white)]">
              فیلتر قیمت
            </p>
          </div>

          <div className="mx-auto w-full mt-4 flex flex-col gap-4">
            <Input
              type="text"
              placeholder="قیمت را وارد نمایید"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <button
              onClick={applyFilters}
              className="bg-[var(--button-primary)] p-2 rounded-xl dark:text-[var(--color-white)] 
                         hover:opacity-80 transition w-[90%] mx-auto"
            >
              اعمال فیلتر
            </button>

            <button
              onClick={resetFilters}
              className="bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] cursor-pointer py-1 px-1.5 
                         rounded-xl hover:bg-gray-400 dark:text-[var(--color-white)] text-[var(--color-black)] 
                         border mx-auto w-[90%]"
            >
              حذف فیلترها
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full max-w-5xl gap-8">
        <div className="max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mt-5">
          {paginatedProducts.map((product) => (
            <ProductsPageProductCard
              key={product._id}
              id={product._id}
              image={product.image}
              title={product.name}
              brand={product.brand}
              price={product.price}
              description={product.description}
              categoryId={typeof product.category === "string" ? product.category : product.category?._id}
            />
          ))}
        </div>
        {paginatedProducts.length > 0 && (
          <HandlePagePagination
            page={page}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
          />
        )}
        {loading && <p role="status">Loading products…</p>}
        {error && <p role="alert">Unable to load products. Please reload and try again.</p>}
        {!loading && !error && paginatedProducts.length === 0 && (
          <div className="text-center text-pink-500 text-2xl">محصولی بر اساس فیلتر ها وجود ندارد</div>
        )}
      </div>
    </div>
  );
}

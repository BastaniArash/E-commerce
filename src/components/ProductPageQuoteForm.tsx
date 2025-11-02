import { useState } from "react";
import Button from "./UI/Button";
import SingleProductsAddComment from "./SingleProductsAddComment";
import SingleProductsshowComments from "./SingleProductsshowComments";
import SingleProductsRelated from "./SingleProductsrelated";

function ProductPageQuoteForm({ id }) {
  const [detailCategory, setDetailCategory] = useState("comment");
  const handleCategori = (value: string) => {
    setDetailCategory(value);
  };

  return (
    <section className="p-6 w-3/4 mx-auto flex justify-between bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
      <div className="flex flex-col items-start  gap-5 bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        <div
          className={`${
            detailCategory === "comment" ? "text-pink-500" : ""
          } cursor-pointer`}
          onClick={() => {
            handleCategori("comment");
          }}
        >
          ثبت نظر
        </div>
        <div
          className={`${
            detailCategory === "showComment" ? "text-pink-500" : ""
          } cursor-pointer`}
          onClick={() => {
            handleCategori("showComment");
          }}
        >
          مشاهده نظرات
        </div>
        <div
          className={`${
            detailCategory === "related" ? "text-pink-500" : ""
          } cursor-pointer`}
          onClick={() => {
            handleCategori("related");
          }}
        >
          محصولات مرتبط
        </div>
      </div>

      <div className="w-[80%] ">
        {detailCategory === "comment" ? (
          <SingleProductsAddComment currentProductId={id} />
        ) : detailCategory === "showComment" ? (
          <SingleProductsshowComments currentProductId={id} />
        ) : (
          <SingleProductsRelated currentProductId={id} />
        )}
      </div>

      <div></div>
    </section>
  );
}

export default ProductPageQuoteForm;

import type { ProductReview } from "../../types/product";
import StarRating from "./StarRating";

const CommentsShowCard = ({ comment }: { comment: ProductReview }) => {
  return (
    <section className="p-4">
      {/* show comments card here   */}
      <div className="flex flex-col bg-[var(--color-white)] dark:bg-[var(--color-gray-textArea)] rounded-lg p-4 gap-3">
        <div className="flex flex-row justify-between items-center w-full">
          <h3 className="text-base font-bold">{comment.name}</h3>
          <p className="text-sm font-semibold">
            {new Date(comment.updatedAt).toLocaleDateString("fa-IR")}
          </p>
        </div>
        <p className="mt-2">{comment.comment}</p>
        <div className="flex gap-2 items-center mt-2">
          <span>امتیاز:</span>
          <StarRating rating={comment.rating || 4} />
        </div>
      </div>
    </section>
  );
};

export default CommentsShowCard;
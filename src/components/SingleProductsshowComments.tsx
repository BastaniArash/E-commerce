import { useEffect, useState } from "react";
import CommentsShowCard from "./UI/CommentsShowCard";
import getSingleProducts from "../api/requests/singleProduct";
const SingleProductsshowComments = ({ currentProductId  }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const realComments = async () => {
      const data = await getSingleProducts(currentProductId);
      const commentsArray = data.reviews;      
      setComments(commentsArray);
    };
    realComments();
  }, [currentProductId]);

  if(comments.length === 0){
    return       <div className="text-center text-pink-600 bg-pink-100 dark:bg-pink-900/20 p-6 rounded-xl mt-4">
           هنوز نظری برای این محصول ثبت نشده است
      </div>
  }



  return (
    <div className="">
      <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
        <div className="flex flex-col gap-8  bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          {comments.map((comment) => (
            <CommentsShowCard
              key={comment._id}
              comment={comment}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductsshowComments;

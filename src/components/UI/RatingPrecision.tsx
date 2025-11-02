import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

interface RatingDisplayProps {
  rating?: number;
}

function RatingDisplay({ rating = 0 }: RatingDisplayProps) {
  const maxStars = 5;
  const fullStars = Math.floor(rating);
  const decimal = rating - fullStars;

  return (
    <div className="flex flex-row" dir="ltr">
      {Array(maxStars)
        .fill(null)
        .map((_, index) => {
          const starNumber = index + 1;
          
          if (starNumber <= fullStars) {
            return <FaStar key={index} style={{ color: "gold" }} />;
          } else if (starNumber > fullStars + 1) {
            return <FaRegStar key={index} style={{ color: "gray" }} />;
          } else {
            // ستاره وسط (نیمه‌پر)
            if (decimal >= 0.5) {
              return <FaStarHalfAlt key={index} style={{ color: "gold" }} />;
            } else if (decimal > 0) {
              return (
                <div
                  key={index}
                  style={{
                    position: "relative",
                    display: "inline-block",
                    width: "1em",
                    overflow: "hidden"
                  }}
                >
                  <FaRegStar style={{ color: "gray", position: "absolute" }} />
                  <div
                    style={{
                      width: `${decimal * 100}%`,
                      overflow: "hidden",
                      position: "relative"
                    }}
                  >
                    <FaStar style={{ color: "gold" }} />
                  </div>
                </div>
              );
            } else {
              return <FaRegStar key={index} style={{ color: "gray" }} />;
            }
          }
        })}
    </div>
  );
}

export default RatingDisplay;

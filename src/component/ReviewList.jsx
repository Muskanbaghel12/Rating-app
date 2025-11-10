import { useContext } from "react";
import { ReviewContext } from "../context/ReviewContext";
import ReviewCard from "./ReviewCard";

const ReviewList = () => {
  const { reviews } = useContext(ReviewContext);

  return (
    <div className="max-w-md mx-auto mt-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
};

export default ReviewList;

import { useContext } from "react";
import { ReviewContext } from "../Context/ReviewContext";

const SummeryCard = () => {
  const { reviews, darkMode } = useContext(ReviewContext);

  return (
    <div
      className={`p-4 mt-6 rounded-lg max-w-sm mx-auto text-center font-semibold shadow-md ${
        darkMode ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-900"
      }`}
    >
      Total Reviews: {reviews.length}
    </div>
  );
};

export default SummeryCard;

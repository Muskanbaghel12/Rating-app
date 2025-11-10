import { useState, useContext } from "react";
import { ReviewContext } from "../Context/ReviewContext";

const RatingForm = () => {
  const { addReview, darkMode } = useContext(ReviewContext);
  const [rating, setRating] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating && name) {
      addReview({ id: Date.now(), rating, name });
      setRating("");
      setName("");
    }
  };

  return (
    <div
      className={`p-8 mt-6 rounded-lg max-w-md mx-auto shadow-lg ${
        darkMode ? "bg-gray-900 text-white placeholder-white" : "bg-sky-200 text-black-800"
      }`}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label> Select Rating:</label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="p-2 rounded border"
        >
          <option value="">Choose...</option>
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={num}>
              {num} Star
            </option>
          ))}
        </select>

        <label> Enter Your Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 rounded border"
          placeholder="Your Name"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RatingForm;

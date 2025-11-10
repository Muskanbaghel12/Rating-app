import { useContext, useState } from "react";
import { ReviewContext } from "../Context/ReviewContext";

const ReviewCard = ({ review }) => {
  const { deleteReview, editReview, darkMode } = useContext(ReviewContext);
  const [edit, setEdit] = useState(false);
  const [newName, setNewName] = useState(review.name);

  const handleEdit = () => {
    if (edit) editReview(review.id, { name: newName });
    setEdit(!edit);
  };

  return (
    <div
      className={`flex justify-between items-center p-3 my-2 rounded-lg shadow ${
        darkMode ? "bg-gray-700 text-white" : "bg-white text-gray-800"
      }`}
    >
      <div>
        <p> {review.rating} Star</p>
        {edit ? (
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="p-1 border rounded"
          />
        ) : (
          <p>{review.name}</p>
        )}
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleEdit}
          className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          {edit ? "Save" : "Edit"}
        </button>
        <button
          onClick={() => deleteReview(review.id)}
          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;

import { createContext, useState } from "react";

export const ReviewContext = createContext();

export const ReviewProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [reviews, setReviews] = useState([]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const addReview = (review) => setReviews([...reviews, review]);

  const deleteReview = (id) => {
    setReviews(reviews.filter((item) => item.id !== id));
  };

  const editReview = (id, updatedReview) => {
    setReviews(
      reviews.map((item) => (item.id === id ? { ...item, ...updatedReview } : item))
    );
  };

  return (
    <ReviewContext.Provider
      value={{ darkMode, toggleDarkMode, reviews, addReview, deleteReview, editReview }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

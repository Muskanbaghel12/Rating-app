import Navbar from "./component/Navbar";
import RatingForm from "./component/RatingForm";
import SummeryCard from "./component/SummeryCard";
import ReviewList from "./component/ReviewList";
import { ReviewProvider } from "./Context/ReviewContext";

const App = () => {
  return (
    <ReviewProvider>
      <div className="min-h-screen transition-all">
        <Navbar />
        <RatingForm />
        <SummeryCard />
        <ReviewList />
      </div>
    </ReviewProvider>
  );
};

export default App;

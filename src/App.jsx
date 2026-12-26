import BookOrder from "./components/BookOrder/BookOrder";
import CardFilter from "./components/CardFilter/CardFilter";
import Container from "./components/Greeter/Greeter";
import Header from "./components/Header";
import Quotes from "./components/Quotes/Quotes";
import Timer from "./components/Timer/Timer";


const App = () => {
  return (
    <div className="w-2/3 m-auto border-[#cccccc] border-x-1 p-10">
      <Header />
      <Container />
      <BookOrder />
      <CardFilter />
      <Timer />
      <Quotes />
    </div>
  );
};

export default App;
import BookOrder from "./components/BookOrder/BookOrder";
import CardFilter from "./components/CardFilter/CardFilter";
import Container from "./components/Greeter/Greeter";
import Header from "./components/Header";

const App = () => {
  return (
    <div className="w-2/3 m-auto border-[#cccccc] border-x-1 p-10">
      <Header />
      <Container />
      <BookOrder />
      <CardFilter />
    </div>
  );
};

export default App;
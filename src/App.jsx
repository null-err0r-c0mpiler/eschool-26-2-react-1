import Container from "./components/Greeter/Container";
import Header from "./components/Header";

const App = () => {
  return (
    <div className="w-2/3 m-auto border-[#cccccc] border-x-1 p-10">
      <Header />
      <Container />
    </div>
  );
};

export default App;
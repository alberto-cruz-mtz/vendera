import Home from "./pages/home/Home";
import { SearchProductByName } from "./../wailsjs/go/bindings/ProductBinding.js";
import { FetchProductProvider } from "./context/FetchProductProvider";

export default function App() {
  const test = async () => {
    const func = await SearchProductByName("leche");
    console.log(func);
  };

  test();

  return (
    <FetchProductProvider>
      <Home />
    </FetchProductProvider>
  );
}

import { ProductProvider } from "./context/ProductContext";
import ProductHome from "./pages/ProductHome";

const App = () => (
  <ProductProvider>
    <ProductHome />
  </ProductProvider>
);

export default App;

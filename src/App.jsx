import { HashRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import NotFound from "./components/NotFound";

// HashRouter: GitHub Pages no reescribe rutas, así que las URLs usan #/
function App() {
  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <p className="demo-bar">Tienda de demostración: productos y precios ficticios, no se realizan cobros.</p>
        <NavBar />
        <main id="contenido" tabIndex="-1">
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/categoria/:categoryId" element={<ItemListContainer />} />
            <Route path="/producto/:productId" element={<ItemDetailContainer />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </HashRouter>
    </CartProvider>
  );
}

export default App;

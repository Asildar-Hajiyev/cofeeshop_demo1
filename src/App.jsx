import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import ProductDetailsModal from "./components/Products/ProductDetailsModal";
import {
  closeProductDetails,
  fetchMenuData,
  selectSelectedProduct,
} from "./redux/slices/menuSlice";
import { fetchNewsData } from "./redux/slices/newsSlice";

function App() {
  const dispatch = useDispatch();
  const selectedProduct = useSelector(selectSelectedProduct);
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch(fetchMenuData());
    dispatch(fetchNewsData());
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => dispatch(closeProductDetails())}
        />
      )}
    </div>
  );
}

export default App;

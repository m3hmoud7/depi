import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Products from "./Products/Products";
import AllData from "./Store/AllData.jsx";
import CartPage from "./Cart/CartPage.jsx";
import { CartProvider } from "react-use-cart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  {
    path: "products",
    element: <Products />,
  },

  {
    path: "cart",
    element: <CartPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <AllData>
        <RouterProvider router={router} />,
      </AllData>
    </CartProvider>
  </StrictMode>,
);

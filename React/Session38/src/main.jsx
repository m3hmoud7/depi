import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Products from "./Products/Products";
import AllData from "./Store/AllData.jsx";
import CartPage from "./Cart/CartPage.jsx";
import { CartProvider } from "react-use-cart";
import PropertiesPage from "./Properties/PropertiesPage.jsx";
import PropertyPage from "./PropertyDetails/PropertyPage.jsx";
import ContactPage from "./Contact/ContactPage.jsx";
import SingleProductPage from "./SingleProduct/SingleProductPage.jsx";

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
    path: "singleProductPage/:id",
    element: <SingleProductPage />,
  },

  {
    path: "cart",
    element: <CartPage />,
  },

  {
    path: "properties",
    element: <PropertiesPage />,
  },
  {
    path: "propertyDetails",
    element: <PropertyPage />,
  },
  {
    path: "contact",
    element: <ContactPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <CartProvider>
    <AllData>
      <RouterProvider router={router} />
    </AllData>
  </CartProvider>,
);

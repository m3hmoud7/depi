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
import ScrollToTop from "react-scroll-to-top";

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
      <ScrollToTop
        smooth
        viewBox="0 0 640 640"
        svgPath="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM337 199L417 279C426.4 288.4 426.4 303.6 417 312.9C407.6 322.2 392.4 322.3 383.1 312.9L344.1 273.9L344.1 424C344.1 437.3 333.4 448 320.1 448C306.8 448 296.1 437.3 296.1 424L296.1 273.9L257.1 312.9C247.7 322.3 232.5 322.3 223.2 312.9C213.9 303.5 213.8 288.3 223.2 279L303.2 199C312.6 189.6 327.8 189.6 337.1 199z"
        color="rgb(255, 135, 0)"
        style={{ background: "transparent", boxShadow: "none" }}
        width="40"
        height="40"
      />
    </AllData>
  </CartProvider>,
);

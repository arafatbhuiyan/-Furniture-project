import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import Home from "./pages/home/Home.jsx";
import About from "./pages/about/About.jsx";
import Contact from "./pages/contact/Contact.jsx";
import Shop from "./pages/shop/Shop.jsx";
import Cart from "./pages/shop/Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
      {
        path:"/",
        element: <Home />
      },
       {
        path:"/about",
        element: <About />
      },
       {
        path:"/contact",
        element: <Contact />
      },
       {
        path:"/shop",
        element: <Shop />
      },
      {
        path:"/cart",
        element: <Cart />
      }
    ]
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
);




import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import Home from "../components/pages/Home";
import Contact from "../components/pages/Contact";
import Services from "../components/pages/Services";

export const router = createBrowserRouter([
   {
      path: "/",
      Component: Layout,
      children: [
         {index: true, Component: Home},
         {path: "/contact", Component: Contact},
         {path: "/services", Component: Services},
      ]
   }
])
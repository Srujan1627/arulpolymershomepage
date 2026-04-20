import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/pages/Home";
import { About } from "./components/pages/About";
import { Industries } from "./components/pages/Industries";
import { Facilities } from "./components/pages/Facilities";
import { ProductsPhotos } from "./components/pages/ProductsPhotos";
import { Quality } from "./components/pages/Quality";
import { Clients } from "./components/pages/Clients";
import { Connect } from "./components/pages/Connect";
import { NotFound } from "./components/pages/NotFound";

import { RD } from "./components/pages/RD";
import { IndustryDetail } from "./components/pages/IndustryDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { path: "", Component: Home },
      { path: "about", Component: About },
      { path: "industries", Component: Industries },
      { path: "industries/:id", Component: IndustryDetail },
      { path: "facilities", Component: Facilities },
      { path: "products-photos", Component: ProductsPhotos },
      { path: "quality", Component: Quality },
      { path: "clients", Component: Clients },
      { path: "connect", Component: Connect },
      { path: "career", element: <Navigate to="/connect#careers" replace /> },
      { path: "rd", Component: RD },
    ],
  },
]);

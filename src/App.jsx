import Dairy from "./component/ComponentRouting/Dairy";
import Fruits from "./component/ComponentRouting/Fruits";
import Meat from "./component/ComponentRouting/Meat";
import ViewAllProduct from "./component/ComponentRouting/ViewAllProduct";
import Home from "./component/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./component/Layout/Layout";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/dairy",
          element: <Dairy />,
        },
        {
          path: "/seafood",
          element: <Meat />,
        },
        {
          path: "/allproduct",
          element: <ViewAllProduct />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;

import "./App.css";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import ProductContainer from "./components/prodcut/ProductContainer";
import OrderContainer from "./components/orders/OrderContainer";
import TaxContainer from "./components/tax/TaxContainer";

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <ProductContainer></ProductContainer>,
    },
    {
      path: "/tax",
      element: <TaxContainer></TaxContainer>,
    },
    {
      path: "/order",
      element: <OrderContainer></OrderContainer>,
    },
  ]);
  return (
    <div className="App">
      <RouterProvider router={appRouter}>
        <Outlet></Outlet>
      </RouterProvider>
    </div>
  );
}

export default App;

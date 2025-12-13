import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import App from "./App"

export const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "shop",
                element: <ShopPage />,
            },
            {
                path: "cart",
                element: <CartPage/>
            }]
            }
]

const router = createBrowserRouter(routes)
export default router

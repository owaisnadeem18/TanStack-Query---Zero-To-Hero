import { createBrowserRouter } from "react-router";
import MainLayout from "../components/Layout/MainLayout";
import Home from "../components/Pages/Home";
import FetchOld from "../components/Pages/FetchOld";
import FetchRQ from "../components/Pages/FetchRQ";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/trad",
                element: <FetchOld />
            },
            {
                path: "/rq",
                element: <FetchRQ />
            },
        ]
    }
])

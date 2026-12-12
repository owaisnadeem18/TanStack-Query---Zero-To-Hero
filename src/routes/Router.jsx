import { createBrowserRouter } from "react-router";
import MainLayout from "../components/Layout/MainLayout";
import Home from "../components/Pages/Home";
import FetchOld from "../components/Pages/FetchOld";
import FetchRQ from "../components/Pages/FetchRQ";
import { FetchIndvPost } from "../components/Pages/FetchIndvPost";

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
            {
                path: "/rq/:id",
                element: <FetchIndvPost />
            },
        ]
    }
])

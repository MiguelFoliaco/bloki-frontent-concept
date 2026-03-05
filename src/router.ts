import { createBrowserRouter } from "react-router";
import { HomePage } from "./modules/home";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomePage,
    }
])
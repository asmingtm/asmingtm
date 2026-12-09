import { createBrowserRouter } from "react-router";
import { AppProvider } from "@providers";
import { AppLayout } from "@layouts";
import { ErrorPage, ProjectViewPage } from "@features";
import { featuresRoutes } from "./feature.routes";

export const appRoutes = createBrowserRouter([
    {
        element: <AppProvider />,
        children: [
            {
                path: "/",
                element: <AppLayout />,
                children: featuresRoutes
            },
            {
                path: "/projects/:projectName",
                element: <ProjectViewPage />
            }
        ]
    },
    {
        path: "*",
        element: <ErrorPage />
    }
]);
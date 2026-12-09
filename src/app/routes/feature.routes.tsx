import type { RouteObject } from "react-router";
import { ContactPage, LandingPage, ProjectListPage } from "@features";

export const featuresRoutes: RouteObject[] = [
    {
        index: true,
        element: <LandingPage />
    },
    {
        path: "/projects",
        element: <ProjectListPage />
    },
    {
        path: "/contact",
        element: <ContactPage />
    },
];
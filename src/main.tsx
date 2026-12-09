import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { appRoutes } from "@routes";
import "@styles";

const root = document.getElementById("root");
createRoot(root!).render(
  <StrictMode>
    <RouterProvider router={appRoutes} />
  </StrictMode>
);
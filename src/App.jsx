import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./pages/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
// import './App.css'
import ErrorPage from "./pages/ErrorPage.jsx";
// import { useState, useEffect } from "react";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/productDetailsPage/:id",
        element: <ProductDetailsPage />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router}></RouterProvider>;
  // return
};

export default App;

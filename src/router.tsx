import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import Article from "./components/Article";
import NotFound from "./components/NotFound";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <LoginForm />,
      },
      {
        path: "/user/:id",
        element: <Dashboard />,
      },
      {
        path: "/create",
        element: <Article />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

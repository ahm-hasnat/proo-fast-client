import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home/Home/Home";
import AuthLayout from "../Layouts/AuthLayout/AuthLayout";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import Coverage from "../Pages/Coverage/Coverage";
import SendParcel from "../Pages/SendParcel/SendParcel";
import PrivateRoute from "./PrivateRoute";






export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: '/coverage',
        Component: Coverage,
         loader: () => fetch('./serviceCenter.json')
      },
      {
        path:'/sendparcel',
       element: <PrivateRoute>
             <SendParcel></SendParcel>
       </PrivateRoute>
      },

    ],
  },
  {
    path:'/',
    Component: AuthLayout,
    children: [
      {
        path:'/signin',
        Component:Login,
      },
      {
        path: '/register',
        Component: Register,
      }
    ]
  }
]);
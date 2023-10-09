import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/errorPage/ErrorPage";
import MainLyout from "../layouts/MainLayout";
import Login from "../Pages/Login/Login";
import SignUp from "../SignUp/SignUp";
import ViewDetails from "../Pages/ViewDetails/ViewDetails";
import PrivateRoute from "./PrivateRoute";
import About from "../Pages/About/About";
import Profile from "../Pages/Profile/Profile";

const router = createBrowserRouter([
    {
        path:'/',
        element: <MainLyout></MainLyout>,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
            {
                path:'/',
                element: <Home></Home>,
                loader: () => fetch('/gala.json')
            },
            {
                path: '/viewDetails/:id',
                element: <PrivateRoute><ViewDetails></ViewDetails></PrivateRoute>,
                loader: () => fetch('/gala.json')
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <SignUp></SignUp>
            },
            {
                path:'/about',
                element: <PrivateRoute><About></About></PrivateRoute>
            },
            {
                path: '/profile',
                element: <PrivateRoute><Profile></Profile></PrivateRoute>
            }
        ]
    }
])
export default router;
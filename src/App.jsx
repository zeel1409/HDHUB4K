import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact, contactData } from "./pages/Contact";
import { Movie } from "./pages/Movie";
import { Applayouts } from "./components/layouts/Applayouts";
import { Error } from "./pages/Error";
import { GetApiData } from "./api/GetApiData";
import { MovieDetails } from "./components/UI/MovieDetail";
import { MovieDetailsLoader } from "./api/getmoviedetails";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";

const router = createBrowserRouter([

    {
        path: "/",
        element: <Applayouts />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/signin",
                element: <SignIn />
            },
            {
                path: "/signup",
                element: <SignUp />
            },
            {
                path: "/about",
                element: <About />,
            },
            {
                path: "/movie",
                element: <Movie />,
                loader: GetApiData,
            },
            {
                path: "/movie/:id",
                element: <MovieDetails />,
                loader: MovieDetailsLoader,
            },
            {
                path: "/contact",
                element: <Contact />,
                action: contactData,
            },
        ]
    }
])

const App = () => {
    return <RouterProvider router={router} />
}

export default App;
import Header from './components/Header';
import About from './pages/About';
import Body from './pages/Body';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import RestaurantMenu from './components/RestaurantMenu';
import Error from './components/Error';
import { lazy, Suspense } from 'react';
import ShimmerUI from './components/Shimmerui';

//! Lazy import
const Grocery = lazy(() => import('./components/Grocery'));

const App = () => {

    return (
        <div className='px-15 py-5'>
            <Header />
            <Outlet />
        </div>
    )
}

const AppRouter = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/cart",
                element: <Cart />
            },
            {
                path: "/restaurants/:resId",
                element: <RestaurantMenu />
            },
            {
                path: "/grocery",
                element: (
                    <Suspense fallback={<ShimmerUI />}>
                        <Grocery />
                    </Suspense>)
            }
        ],
        errorElement: <Error />
    }
])

export default AppRouter;
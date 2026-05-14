import { createBrowserRouter } from 'react-router-dom'
import App from '../App';
import Home from '../pages/Home';
import Menu from '../pages/Menu';
import Contact from '../pages/Contact';
import About from '../pages/About';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AdminDashboard from '../pages/AdminDashboard';


const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {
                path:"",
                element: <Home/>,
            },
            {
                path:'menu',
                element: <Menu />
            },
            {
                path:'menu/productId',
                element: <Menu />
            },
            {
                path:'contact',
                element: <Contact />
            },
            {
                path:'about',
                element: <About />
            },
            {
                path: 'login',
                element : <Login />
            },
            {
                path: 'register',
                element : <Register />
            },
            {
                path: 'admin',
                element : <AdminDashboard />
            }

        ],
    }
]);

export default router;
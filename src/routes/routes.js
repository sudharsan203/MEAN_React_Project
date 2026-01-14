import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Mobiles from '../pages/Mobiles';
import RestApis from '../restApis';
import NotFound from '../pages/NotFound';
import Register from '../pages/Register';
import Login from '../pages/Login';

const routesList = createBrowserRouter(
  [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'mobiles',
        element: <Mobiles />,
      },
      {
        path: 'mobilelist',
        element: <RestApis />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'login',
        element: <Login />,
      },
    ],
  },
]
);

export default routesList;

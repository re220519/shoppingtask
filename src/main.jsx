import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Product from './pages/Product.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import { Provider } from 'react-redux';
import store from './redux/Store.js';
import Cart from './pages/Cart.jsx';
import CheckOut from './pages/CheckOut.jsx';

const router=createBrowserRouter([
  {path:"",element:<App/>,
  children:[
    {path:"/",element:<Home />},
    {path:"/about",element:<About />},
    {path:"/product",element:<Product />},
    {path:"/productDetails/:id", element:<ProductDetails />},
    {path:"/login",element:<Login  />},
    {path:"/dashboard",element:<Dashboard/>},
    {path:"/cart",element:<Cart />},
    {path:"/checkout",element: <CheckOut />}
    
  ]

  },
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Provider store={store}>
    <RouterProvider router={router}/>
  </Provider>
  </StrictMode>,
)

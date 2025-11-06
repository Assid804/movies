import ReactDOM from 'react-dom/client'
import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './components/Home.jsx'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import LoginForm from './components/pages/loginForm.jsx'
import SelectPlan from './components/pages/SelectPlan.jsx'
import Payment from './components/pages/Payment.jsx'
import ReceiptPage from './components/pages/ReceiptPage.jsx'
import Movies from './components/Movies.jsx'
import AboutUs from './components/pages/AboutUs.jsx'
import MovieDetails from './components/pages/MovieDetail.jsx'
import Watchlist from './components/pages/WatchList.jsx'


const router = createBrowserRouter([
  { path: '/register', element: <Register /> },
    { path: '/login', element: <Login /> },
     { path: '/loginform', element: <LoginForm /> },
     { path: '/plan', element: <SelectPlan /> },
     { path: '/payment', element: <Payment /> },
     { path: '/receipt', element: <ReceiptPage /> },
     { path: '/', element: <Home /> },
     { path: '/movies', element: <Movies /> },
     { path: '/about', element: <AboutUs /> },
     { path: "/movie/:id", element: <MovieDetails /> },
     { path: '/watchlist', element: <Watchlist /> }

  

]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
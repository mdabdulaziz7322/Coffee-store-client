import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layouts/MainLayout';
import Home from './components/Home';
import AddCoffee from './components/AddCoffee';
import UpdateCoffee from './components/UpdateCoffee';
import CoffeeDetails from './components/CoffeeDetails';
import Signin from './components/Signin';
import SignUp from './components/SignUp';
import AuthProvider from './context/AuthProvider';
import Users from './components/Users';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader: () => fetch('http://localhost:2000/coffees'),
        Component: Home
      },
      {
        path: "addCoffee",
        Component: AddCoffee
      },
      {
        path: "coffee/:id",
        Component: CoffeeDetails,
        loader: ({ params }) => fetch(`http://localhost:2000/coffees/${params.id}`)
      },
      {
        path: "updateCoffee/:id",
        loader: ({ params }) => fetch(`http://localhost:2000/coffees/${params.id}`),
        Component: UpdateCoffee
      },
      {
        path: 'signin',
        Component: Signin,
      },
      {
        path: 'signup',
        Component: SignUp,
      },
      {
        path: 'users',
        loader: () => fetch('http://localhost:2000/users'),
        Component: Users,
      }

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)

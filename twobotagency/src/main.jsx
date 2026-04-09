import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Final from './Components/Final.jsx';
import Error from './Components/Error.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Final
  },
  {
    path: "*",
    Component: Error
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)

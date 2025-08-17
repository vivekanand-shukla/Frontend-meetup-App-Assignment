import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter ,RouterProvider} from 'react-router-dom'
import './index.css'
import Details from './Details.jsx'
import App from './App.jsx'

const routes =  createBrowserRouter([
 { path:"/" ,element: <App />},
 { path : "/details/:id" , element:<Details/>}

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes}  />
  </StrictMode>,
)

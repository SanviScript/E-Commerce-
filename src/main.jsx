import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/css/style.css"
import Home from './Home.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import RootLayout from './RootLayout.jsx'
import ProductListing from './ProductListing.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route element={<RootLayout/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='products' element={<ProductListing/>}/>
    </Route>
  </Routes>
  </BrowserRouter>
)

import React from 'react'
import {BrowserRouter ,Routes,Route} from 'react-router-dom'
import Navbar from './Navbar'
import Home from './components/Home'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/products' element={<Products />}/>
          <Route path='/products/:id' element={<ProductDetails />}/>
        </Routes>
      </BrowserRouter>
     
    </div>
  )
}

export default App

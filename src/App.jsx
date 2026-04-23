import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import ProductDetailsPage from './Pages/ProductDetailsPage'
import ShopPage from './Pages/ShopPage'
import ContactPage from './Pages/ContactPage'
import BlogPage from './Pages/BlogPage'
import WishlistPage from './Pages/WishlistPage'
import Shoppingcart from './Pages/Shoppingcart'
import SearchbarPage from './Pages/SearchbarPage'



const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/shop' element={<ShopPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path='/contact' element={<ContactPage/>}/>
      <Route path='/blog' element={<BlogPage/>}/>
      <Route path='/wishlist' element={<WishlistPage/>}/>
      <Route path='/cart' element={<Shoppingcart/>}/>
      <Route path='/search' element={<SearchbarPage/>}/>
  
    </Routes>
    </>
  )
}

export default App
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
import WomenPage from './Pages/WomenPage'
import WatchPage from './Pages/WatchPage'
import ShoesPage from './Pages/ShoesPage'
import BackpackPage from './Pages/BackpackPage'
import BuynowPage from './Pages/BuynowPage'
import EasyTshirt from './Pages/EasyTshirt'
import CasualBag from './Pages/CasualBag'
import CasualJackets from './Pages/CasualJakcet'
import CasualShoes from './Pages/CasualShoes'
import ToteBag from './Pages/ToteBag'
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
      <Route path='/women' element={<WomenPage/>}/>
      <Route path='/watch' element={<WatchPage/>}/>
      <Route path='/bag' element={<BackpackPage/>}/>
      <Route path='/shoes' element={<ShoesPage/>}/>
      <Route path='/buynow' element={<BuynowPage/>} />
      <Route path='/easy-tshirt' element={<EasyTshirt/>} />
      <Route path='/casual-jacket' element={<CasualJackets/>} />
      <Route path='/casual-bag' element={<CasualBag/>} />
      <Route path='/casual-shoes' element={<CasualShoes/>} />
      <Route path='/tote-bag' element={<ToteBag/>} />
    </Routes>
    </>
  )
}

export default App
import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import Services from '../Components/Services'
import ManyItems from '../Components/ManyItems'
import HotDeals from '../Components/HotDeals'
import Products from '../Components/Products'
import Blogs from '../Components/Blogs'
import BrandLogo from '../Components/BrandLogo'
import Newsletter from '../Components/Newsletter'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
    
    <Navbar/>
    <Banner/>
    <Services/>
    <ManyItems/>
    <HotDeals/>
    <Products/>
    <Blogs/>
    <BrandLogo/>
    <Newsletter/>
    <Footer/>
    </>
  )
}

export default Home
import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import ProductDetails from './ProductDetails'
import ProductDescription from './ProductDescription'
import RelatedProduct from './RelatedProduct'
import Newsletter from '../Components/Newsletter'
const ProductDetailsPage = () => {
  return (
    <>
    
    <Navbar/>
    
    <ProductDetails/>
    <ProductDescription/>
    <RelatedProduct/>
    <Newsletter/>
    
    <Footer/>
    
    </>
  )
}

export default ProductDetailsPage
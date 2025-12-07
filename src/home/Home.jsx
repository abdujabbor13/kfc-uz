import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Slider from './components/Slider'
import Cards from './components/Cards'
import ProductInfo from './components/ProductInfo'

const Home = () => {
  return (
    <div>
      <Header />
      <Slider />
      <Cards />
      <ProductInfo />
      <Footer />
    </div>
  )
}

export default Home

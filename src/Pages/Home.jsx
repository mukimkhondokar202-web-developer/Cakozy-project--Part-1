import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import OurOffer from '../Components/OurOffer'
import BestSeller from '../Components/BestSeller'
import BrandLogo from '../Components/BrandLogo'
import OurBlogs from '../Components/OurBlogs'
import Footer from '../Components/Footer'


const Home = () => {
  return (
    <>
      <Navbar />

      <Banner />

      <OurOffer/>

      <BestSeller/>

      <BrandLogo/>

      <OurBlogs/>

      <Footer/>
    </>
  )
}

export default Home
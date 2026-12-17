import React from 'react'
import '../Pricing/page-pricing.scss'
import Navbar from '../../components/shared/NavBar/Navbar'
import Navbar2 from '../../components/shared/NavBar2/Navbar2'
import Footer from '../../components/shared/Footer/Footer'
import Pricing from '../../components/shared/Pricing/Pricing'
import Payment from '../../components/shared/Payment/Payment'
import Access from '../../components/shared/Access/Access'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Subscribe from '../../components/shared/Subscribe/Subscribe'

const PricingPage = () => {
  return (
    <div className='pricing-page'>
        <Navbar />
        <Navbar2 />
        <Pricing />
        <Payment/>
        <Access />
        <Testimonials />
        <Subscribe />
        <Footer />
    </div>
  )
}

export default PricingPage
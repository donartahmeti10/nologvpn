import React from 'react'
import '../VPN/vpn-page.scss'
import Navbar from '../../components/shared/NavBar/Navbar'
import Navbar2 from '../../components/shared/NavBar2/Navbar2'
import Vpnn from '../../components/pages/Vpn/Vpnn'
import Featuress from '../../components/shared/Features/Featuress'
import Location from '../../components/shared/Location/Location'

import Payment from '../../components/shared/Payment/Payment'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Subscribe from '../../components/shared/Subscribe/Subscribe'
import Footer from '../../components/shared/Footer/Footer'
import Securityy from '../../components/pages/Vpn/Securityy'

const Vpn = () => {
  return (
    <div className='vpn-page'>
        <Navbar/>
        <Navbar2 />
        <Vpnn />
        <Featuress />
        <Location />
        <Securityy />
        <Payment />
        <Testimonials />
        <Subscribe />
        <Footer />
    </div>
  )
}

export default Vpn
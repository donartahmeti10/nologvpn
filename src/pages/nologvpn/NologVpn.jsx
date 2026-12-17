import React from 'react'
import '../nologvpn/nolog-page.scss'
import Navbar from '../../components/shared/NavBar/Navbar'
import Navbar2 from '../../components/shared/NavBar2/Navbar2'
import Nolog from '../../components/pages/Nolog/Nolog'
import GetApp from '../../components/pages/Nolog/GetApp'
import Security from '../../components/shared/Security/Security'
import Access from '../../components/shared/Access/Access'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Subscribe from '../../components/shared/Subscribe/Subscribe'
import Footer from '../../components/shared/Footer/Footer'

const NologVpn = () => {
  return (
    <div className='nolog-page'>
        <Navbar />
        <Navbar2 />
        <Nolog />
        <GetApp />
        <Security />
        <Access/>
        <Testimonials />
        <Subscribe />
        <Footer />
    </div>
  )
}

export default NologVpn
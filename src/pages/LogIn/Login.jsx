import React from 'react'
import Navbar from '../../components/shared/NavBar/Navbar'
import Navbar2 from '../../components/shared/NavBar2/Navbar2'
import Footer from '../../components/shared/Footer/Footer'
import Logiin from '../../components/pages/Login/Login'

const Login = () => {
  return (
    <div>
        <Navbar />
        <Navbar2 />
        <Logiin />
        <Footer />
    </div>
  )
}

export default Login
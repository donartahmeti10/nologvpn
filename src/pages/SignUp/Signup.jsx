import React from 'react'
import Navbar from '../../components/shared/NavBar/Navbar'
import Navbar2 from '../../components/shared/NavBar2/Navbar2'
import SignUp from '../../components/pages/Signup/SignUp'
import Footer from '../../components/shared/Footer/Footer'

const Signup = () => {
  return (
    <div>
        <Navbar />
        <Navbar2/> 
        <SignUp />
        <Footer />
    </div>
  )
}

export default Signup
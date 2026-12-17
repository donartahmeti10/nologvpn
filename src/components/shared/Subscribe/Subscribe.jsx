import React, {useState} from 'react'
import './subscibe.scss'
import {TfiEmail} from 'react-icons/tfi'

const Subscribe = () => {

    const [email2, setEmail2] = useState('');

  return (
    <div className='subscribe'>
        <div className="bg-subscribe"></div>
        <div className="top-subscribe"  data-aos="fade-up"
     data-aos-duration="3000">
            <h1>Subscribe to our <strong>newsletter</strong></h1>
            <div className="email-container">
                <span><TfiEmail /></span>
                <input type="email"
                id='email2'
                name='email2'
                value={email2}
                onChange={(e) => setEmail2(e.target.value)}
                placeholder='Enter email address...'
                />
                <button className='btn'>Subscribe</button>
            </div>
        </div>
    </div>
  )
}

export default Subscribe
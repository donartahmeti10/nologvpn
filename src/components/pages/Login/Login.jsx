import React, {useState} from "react";
import "../Login/Login.scss";
import {AiFillEyeInvisible, AiFillEye } from "react-icons/ai";
import {VscUnlock} from 'react-icons/vsc'
import {TfiEmail} from 'react-icons/tfi'
import {RiDoubleQuotesL, RiDoubleQuotesR} from 'react-icons/ri'
import Carousel from "react-elastic-carousel";
import { TestimonialsData } from "../../shared/Testimonials/TestimonialsData";
import { Link } from "react-router-dom";

const Logiin = () => {

  const [viewPassword, setViewPassword] = useState(false);

  return (
    <div className="images-component">
      <div className="shadow"></div>
      <div className="top-login">
        <div className="left-side">
          <h2>Trusted By Millions Of <strong>Satisfied Customers</strong></h2>
      <div className="left-side-testimonials"></div>
        <div className="bg-login">
          <Carousel className="slider">
            {TestimonialsData.map((props) => {
              return (
                <div key={props.id} className="item-testimonial">
                  <div className="top">
                    <div className="quotes">
                      <RiDoubleQuotesL />
                    </div>
                    <h1>{props.title}</h1>
                    <p>{props.paragraf}</p>
                    <div className="quotes1">
                      <RiDoubleQuotesR />
                    </div>
                  </div>
                  <div className="bottom">
                    <div
                      className="testimonials-icon"
                      style={{ content: `url(${props.image})` }}
                    ></div>
                    <div className="wrap">
                    <span>{props.name}</span>
                    <small>{props.position}</small>
                    </div>
                  </div>
                </div>
              );
            })}
          </Carousel>
          </div>
        </div>
        <div className="login-page">
          <h1>Log in to NeuralVPN</h1>

          <p>Welcome back to your account</p>

          <div className="username">
            <span>
              {" "}
              <TfiEmail />{" "}
            </span>
            <input type="email" placeholder="Email address" />
          </div>

          <div className="username">
            <span>
              {" "}
              <VscUnlock />{" "}
            </span>
            <input 
            type= {viewPassword ? "text" : "password"}
             placeholder="Password" />
            <small onClick={() => setViewPassword(!viewPassword)}>
              {viewPassword ? <AiFillEye /> : <AiFillEyeInvisible  /> }
            </small>
          </div>

          <div className="inline-login">
            <div className="remember-me">
              <input type="checkbox" />
              <h5>Remember Me</h5>
            </div>
            <div className="paragraff">
              <h6>Forgot Password?</h6>
            </div>
          </div>
          <button>Log in</button>
          <div className="login-register">
            <h3>New to NeuralVPN? </h3>
            <Link to='/signup'>
            <h4>Register</h4>
            </Link>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logiin;

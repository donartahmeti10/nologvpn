import React, {useState} from "react";
import "../Signup/signup.scss";
import {AiFillEyeInvisible, AiFillEye } from "react-icons/ai";
import { VscUnlock } from "react-icons/vsc";
import { TfiEmail } from "react-icons/tfi";
import { BsPerson } from "react-icons/bs";
import { GoLock } from "react-icons/go";
import Carousel from "react-elastic-carousel";
import { Link } from "react-router-dom";
// import { DataSignup } from "./Datasignup";

const SignUp = () => {

  const [viewPassword, setViewPassword] = useState(false);
  const [viewPassword1, setViewPassword1] = useState(false);


  return (
    <div className="signup-container">
      <div className="shadow"></div>
      <div className="top-signup">
        <div className="left-signup">
          <Carousel className="slider">
            <div className="signup1">
              
              <button className="btn-signup">Why use VPN?</button>
              <div className="title">
              <span>Enjoy a fast and stable connection anywhere.</span>
              </div>
              <div className="paragraf1">
              <p>
                It’s time to give your digital life one extra layer of
                protection and keep all prying eyes at bay! With NeuralVPN, you
                can stay untraceable and anonymous online.{" "}
              </p>
              </div>
              <div className="image1-signup"></div>
            </div>
            <div className="signup1">
              <button className="btn-signup">Security</button>
              <div className="title">
              <span>Unbreakable <strong>VPN Security</strong></span>
              </div>
              <div className="paragraf2">
              <p>
                With a strict no-logs policy and a ton of customizable privacy
                features, trust that your data is protected by the most
                transparent and privacy-focused VPN ever created.
              </p>
              </div>
              <div className="image2-signup"></div>
            </div>
            <div className="signup1">
              <div className="text">
              <button className="btn-signup">Apps</button>
              <div className="title">
              <span>Protect all of <strong>your devices</strong></span>
              </div>
              <div className="paragraf">
              <p>
                Do you use Windows at work, macOS at home, and Linux for your
                special projects? You’ll enjoy online privacy and security on
                every platform.
              </p>
              </div>
              </div>
              <div className="image3-signup"></div>
            </div>
          </Carousel>
        </div>
        <div className="login-page">
          <h1>Create Account</h1>

          <p>Create your free account and protect your privacy.</p>

          <div className="username">
            <span>
              {" "}
              <BsPerson />{" "}
            </span>
            <input type="name" placeholder="Full name" />
          </div>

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
        
          <div className="username">
            <span>
              {" "}
              <GoLock />{" "}
            </span>
            <input
            type= {viewPassword1 ? "text" : "password"}
            placeholder="Password" />
              <small onClick={() => setViewPassword1(!viewPassword1)}>
              {viewPassword1 ? <AiFillEye /> : <AiFillEyeInvisible  /> }
            </small>
          </div>

          <div className="inline-login1">
            <div className="remember-me">
              <input type="checkbox" />
              <h5>
                I agree to our <small>Terms & Conditions</small> and{" "}
                <small>Privacy Policy</small>
              </h5>
            </div>
          </div>
          <div className="inline-login">
            <div className="remember-me">
              <input type="checkbox" />
              <div className="item-signup">
                <h5>Sign up for email newsletter (optional)</h5>
                <span>
                  We would like to keep in touch and send you news and offers.
                </span>
              </div>
            </div>
          </div>
          <button>Sign Up</button>
          <div className="login-register">
            <h3>Already an account?</h3>
            <Link to="/login">
              <h4>Log in</h4>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

import React from "react";
import "./location.scss";
import { FiArrowRight } from "react-icons/fi";

const Location = () => {
  return (
    <div className="location-container">
        <div className="left-side">
          <button className="btn-one">Why use VPN</button>
          <h6>
            Enjoy a fast and stable <h1> connection anywhere.</h1>
          </h6>
          <p>
            It's time to give your digital life one extra layer of protection
            and keep all prying eyes at bay! With NologVPN, you can stay
            untraceable and anonymous online.{" "}
          </p>
          <div className="buttons-location">
            <button className="btn">Check Locations</button>
              <button className="btn-two">
                Learn more <FiArrowRight />
              </button>
          </div>
        </div>

        <div className="right-side" data-aos="fade-left">
          <div className="imagee1"></div>
          <div className="image2"></div>
          <div className="image3"></div>
          <div className="image4"></div>
          <div className="image5"></div>
          <div className="image6"></div>
          <div className="image7"></div>
          <div className="image8"></div>
        </div>
      </div>
  );
};

export default Location;

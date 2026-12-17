import React from "react";
import "./appsbanner.scss";

const Appsbanner = () => {
  return (
    <div className="appss-container">
      <div className="right-side1" data-aos="fade-right">
        <div className="images1"></div>
        <div className="images2"></div>
        <div className="images3"></div>
        <div className="images4"></div>
        <div className="images5"></div>
        <div className="images6"></div>
        <div className="images7"></div>
      </div>
      <div className="left-side1">
        <button className="btn-one">Apps</button>
        <h6>
          Protect all of <strong>your devices</strong>
        </h6>
        <p>
          Do you use Windows at work, macOS at home, and Linux for your special
          projects? You'll enjoy online privacy and security on every platform.
          There's a NologVPN application for Windows, macOS, iOS, Android, Linux
          and even Android TV. Oh, and also encrypted proxy extensions for
          Chrome, Firefox, and Edge.
        </p>
        <span>Available on:</span>
        <div className="line-company"></div>
        <div className="buttons-location">
          <button className="btn">Choose Your Apps</button>
        </div>
      </div>
    </div>
  );
};

export default Appsbanner;

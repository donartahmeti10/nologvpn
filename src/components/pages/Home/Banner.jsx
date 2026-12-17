import React from "react";
import "./banner.scss";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <div className="container">
      <div className="shadow" />
      <div className="first-banner">
        <h2 data-aos="fade-down">Simple Solution To Protect Privacy</h2>
        <Link to='/nolog' className="link-btn">
        <button className="btn">Get NologVPN</button>
        </Link>
        <div className="first-banner-two">
          <div className="white-bg"></div>
          <div className="blue-bg"></div>
          <div className="all-color">
            <div className="red"></div>
            <div className="yellow"></div>
            <div className="green"></div>
          </div>
          <div className="map-banner"></div>
          <div className="icon-banner"></div>
          <div className="border-banner">
            <div className="icon-key"></div>
            <p>Get Premium</p>
          </div>
          <div className="text-connected">
            <h5>Connected</h5>
          </div>
          <div className="item-banner">
            <div className="icon-location"></div>
            <p>Kosovo</p>
          </div>
          <div className="all-circle">
            <div className="circle1"></div>
            <div className="circle2"></div>
            <div className="circle3"></div>
            <div className="circle4"></div>
            <div className="icon-circle"></div>
          </div>
          <div className="group-banner1"></div>
          <div className="flag-kosova"></div>
          <div className="text-city">
            <h1>Kosovo</h1>
            <p>Prizren</p>
          </div>
          <div className="text-city1">
            <h1>333</h1>
            <p>Ping</p>
          </div>
          <div className="arrow-banner1">
            <MdKeyboardArrowRight />
          </div>
          </div>
          <div className="line-banner-one"></div>
        </div>
      </div>
  );
};

export default Banner;

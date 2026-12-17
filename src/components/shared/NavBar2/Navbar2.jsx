import React, { useState, useEffect } from "react";
import "./navbar2.scss";
import { Link } from "react-router-dom";
import { MdKeyboardArrowDown } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { CgMenuGridO } from "react-icons/cg";
import { AiOutlineMenu } from "react-icons/ai";
import Featuresmm from "./Featuresmm";
import Apps from "./Apps";
import Resources from "./Resources";
import MobileNav from "./MobileNav";

const Navbar2 = () => {
const [isScrolled, setIsScrolled] = useState(false);
const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsScrolled(scrollHeight > 25 ? true : false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? "nav-scroll" : ""}>
      <div className="box">
        <Link to="/" className="nav-logo"></Link>
        <div className="border"></div>
        <div className="icon-navbar">
          <div className="icons">
            <CgMenuGridO />
          </div>
          <div className="arrow">
            <MdKeyboardArrowDown />
          </div>
        </div>
      </div>

      <div className="nav-links">
        <div className="nav-link">
          <Link to="/vpn" className="nav2-link vpn-link">
            What is VPN?
            <MdKeyboardArrowDown />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link features-link">
            Features
            <MdKeyboardArrowDown />
            <Featuresmm />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link apps-link">
            Apps
            <MdKeyboardArrowDown />
            <Apps />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/pricing" className="nav2-link pricing-link">
            Pricing
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link resources-link">
            Resources
            <MdKeyboardArrowDown />
            <Resources />
          </Link>
        </div>
      </div>

      <div className="nav-right">
        <div className="nav-icoon">
          <BiSearch />
        </div>
        <Link to="/login" className="first-button">
          Log In
        </Link>
        <Link to="/signup" className="btn">
          Sign Up
        </Link>
      </div>
     {showSidebar ? <MobileNav closeSidebar={() => setShowSidebar(false) } /> : null } 
      <button className="menu-button" onClick={() => setShowSidebar(true)} >
        <AiOutlineMenu />
      </button>
    </nav>
  );
};

export default Navbar2;

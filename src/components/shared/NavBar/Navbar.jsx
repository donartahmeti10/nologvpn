import React from "react";
import "./navbar.scss";
import "./languangee.scss"
import { MdKeyboardArrowDown } from "react-icons/md";
import Megaamenu from "./Megaamenu";
import Megamenu2 from "./Megamenu2";
import Megaamenu3 from "./Megamenu3";
import SelectLanguage from "../SelectLanguage/SelectLanguage";

const Navbar = (props) => {
  return (
    <div className="first-navbar">
      <div className="items">
        <div className="icons">
          <div className="img" />
          <span>Your IP:</span>
          <p>185.248.173.160</p>
          <div className="icon" />
        </div>
        <div className="country">
          <span>Country: </span>
          <div className="nav2-link flag" />
          <p>Kosovo</p>
          <div className="icon1" />
          <Megaamenu />
        </div>
        <div className="server">
          <div className="servericon" />
          <span>ISP:</span>
          <p>DataCamp Limited</p>
          <div className="icon2" />
        </div>
        <div className=" unlock">
          <div className="nav2-link unlckimg" />
          <span>Your Status:</span>
          <p>Exposed</p>
          <div className="icon3" />
          <Megamenu2 />
        </div>
        {/* <div className=" flags">
          <div className="nav2-link eng" />
          <p>English</p>
          <MdKeyboardArrowDown />
          <Megaamenu3 />
        </div> */}
         <SelectLanguage
          setLanguage={props.setLanguage}
          language={props.language}
          />
      </div>
    </div>
  );
};

export default Navbar;

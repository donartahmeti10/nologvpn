import React, { useState } from "react";
import "./mobilenav.scss";
import { Link } from "react-router-dom";
import { CgClose, CgMenuGridO } from "react-icons/cg";
import {BiSearch} from 'react-icons/bi'
import {MdKeyboardArrowDown  } from 'react-icons/md';
import { AiOutlineArrowDown, AiOutlineArrowRight } from "react-icons/ai";
import {
  AppsData,
  AppsData1,
  AppsData2,
  AppsData3,
  ResorcesData,
  ServicesData,
} from "./Features";
import Carousel from "react-elastic-carousel";

const MobileNav = (props) => {
  const [dropdown, setDropdown] = useState(false);
  const [dropdown1, setDropdown1] = useState(false);
  const [dropdown2, setDropdown2] = useState(false);

  return (
    <div className="mobile-nav">
      <div className="sidebar">
        <div className="logo-container">
          <Link to="/" className="sidebar-logo"></Link>
          <div className="icon-mobilenav">
          <div className="icons-box">
            <CgMenuGridO />
          </div>
          <div className="arrow-down">
            <MdKeyboardArrowDown />
          </div>
        </div>
          <button onClick={props.closeSidebar}>
            <CgClose />
          </button>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/nolog" className="link">
              What is VPN?
            </Link>
            <button>
              <AiOutlineArrowDown />
            </button>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
              Features
            </Link>
            <button onClick={() => setDropdown(!dropdown)}>
              <AiOutlineArrowDown />
            </button>
          </div>

          {dropdown ? (
            <div className="dropdown-links">
              <h6>FEATURES</h6>
              {ServicesData.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <p>{props.title}</p>
                    </div>
                  </Link>
                );
              })}
              <div className="items">
                <p>View All Features</p>
                <button className="btn">
                  <AiOutlineArrowRight />
                </button>
              </div>
              <h6>SERVERS</h6>
              <div className="maping" />
              <div className="spain" />
              <div className="italy" />
              <div className="turkey" />
              <div className="usa" />
              <div className="items">
                <p>View Server List</p>
                <button className="btn">
                  <AiOutlineArrowRight />
                </button>
              </div>
              <h6>SERVERS</h6>
            </div>
          ) : null}
        </div>
        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
              Apps
            </Link>
            <button onClick={() => setDropdown1(!dropdown1)}>
              <AiOutlineArrowDown />
            </button>
          </div>
          {dropdown1 ? (
            <div className="dropdown-links">
              <h6>DESKTOP / MOBILE</h6>
              {AppsData.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <p>{props.link}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : null}
          {dropdown1 ? (
            <div className="dropdown-links">
              <h6>DEVICES</h6>
              {AppsData1.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <p>{props.link}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : null}
          {dropdown1 ? (
            <div className="dropdown-links">
              <h6>GAMING</h6>
              {AppsData2.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <p>{props.link}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : null}
          {dropdown1 ? (
            <div className="dropdown-links">
              <h6>EXTENSIONS</h6>
              {AppsData3.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <p>{props.link}</p>
                    </div>
                  </Link>
                );
              })}
              <div className="items">
                <p>View All Apps</p>
                <button className="btn">
                  <AiOutlineArrowRight />
                </button>
              </div>
              <h5>Nologvpn BLOG</h5>
              <Carousel itemsToShow={1} className="a2">
                <div className="container-carousel">
                  <div className="items-carousel">
                    <div className="image" />
                    <div className="shadow-carousel" />
                    <div className="logo-carousel" />
                    <h4>Zero Restrictions, Unlimited Content</h4>
                    <div className="items1">
                      <p>Learn more</p>
                      <button className="btn">
                        <AiOutlineArrowRight />
                      </button>
                    </div>
                    <div className="mask" />
                  </div>
                </div>
              </Carousel>
              <div className="items">
                <p>View Blog</p>
                <button className="btn">
                  <AiOutlineArrowRight />
                </button>
              </div>
            </div>
          ) : null}
        </div>
        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/pricing" className="link">
              Pricing
            </Link>
          </div>
        </div>
        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
              {" "}
              Resources
            </Link>
            <button onClick={() => setDropdown2(!dropdown2)}>
              <AiOutlineArrowDown />
            </button>
          </div>
          {dropdown2 ? (
            <div className="dropdown-links">
              <h6>RESOURCES</h6>
              {ResorcesData.map((props) => {
                return (
                  <Link to={props.to}>
                    <div className="flex">
                    <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="icon-mobile"
                        style={{ content: `url(${props.icon})` }}
                      ></div>
                      <div className="flex-mobile">
                        <p>{props.title}</p>
                        <div className="resources-text">
                        <span>{props.text}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
              <div className="items">
                <p>View All Apps</p>
                <button className="btn">
                  <AiOutlineArrowRight />
                </button>
              </div>
              <h5>TIPS & TRICKS</h5>
              <div className="all1">
              <Carousel className="a3" itemsToShow={1} >
                <div className="container-carousel">
                  <div className="items-carousel">
                    <div className="image1" />
                    <div className="shadow-carousel1" />
                    <div className="logo-carousel1" />
                    <h6>Create Your Free NologVPN Account</h6>
                    <span>Learn More About How To Create Your Free Nolog Account</span>
                    <div className="items2">
                      <p>Learn more</p>
                      <button className="btn">
                        <AiOutlineArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </Carousel>
              </div>
            </div>
          ) : null}
        </div>
        <div className="sidebar-auth">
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
      </div>
      <div className="backdrop" onClick={props.closeSidebar}></div>
    </div>
  );
};

export default MobileNav;

<div className="all-apps">
  <div className="apps-image-carousel">
    <div className="text-apps">
      <h5>aaa</h5>
    </div>
  </div>
</div>;

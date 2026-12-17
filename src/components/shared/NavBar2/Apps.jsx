import React from "react";
import "./apps.scss";
import "./features.scss";
import { AppsData, AppsData1, AppsData2, AppsData3 } from "./Features";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import Carousel from "react-elastic-carousel";

const Apps = () => {
  return (
    <div className="megamenu-apps apps-container">
      <div className="table">
        <div className="left">
          <div className="all-apps">
            <h5>DESKTOP / MOBILE</h5>
            {AppsData.map((a) => {
              return (
                <Link key={a.id} to={a.to} className="apps-item1">
                  <div className="items-flex">
                    <div className="apps-flex-items">
                      <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="apps-icon"
                        style={{ content: `url(${a.icon})` }}
                      ></div>
                      <div className="link-apps">{a.link}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
            <div className="view">
              <h4>View All Apps</h4>
              <button className="btn">
                <AiOutlineArrowRight />
              </button>
            </div>
          </div>
          <div className="all-apps">
            <h5>DEVICES</h5>
            {AppsData1.map((a) => {
              return (
                <Link key={a.id} to={a.to} className="apps-item">
                  <div className="items-flex">
                    <div className="title-apps">{a.title}</div>
                    <div className="apps-flex-items">
                      <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="apps-icon"
                        style={{ content: `url(${a.icon})` }}
                      ></div>
                      <div className="link-apps">{a.link}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="all-apps">
            <h5>GAMING</h5>
            {AppsData2.map((a) => {
              return (
                <Link key={a.id} to={a.to} className="apps-item">
                  <div className="items-flex">
                    <div className="title-apps">{a.title}</div>
                    <div className="apps-flex-items">
                      <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="apps-icon"
                        style={{ content: `url(${a.icon})` }}
                      ></div>
                      <div className="link-apps">{a.link}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="all-apps">
            <h5>EXTENSIONS</h5>
            {AppsData3.map((a) => {
              return (
                <Link key={a.id} to={a.to} className="apps-item">
                  <div className="items-flex">
                    <div className="title-apps">{a.title}</div>
                    <div className="apps-flex-items">
                      <div className="circle" />
                      <div className="all">
                        <div className="circle1">
                          <div className="circle2"></div>
                        </div>
                      </div>
                      <div
                        className="apps-icon"
                        style={{ content: `url(${a.icon})` }}
                      ></div>
                      <div className="link-apps">{a.link}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="right">
        <h6>Tips & tricks</h6>
          <div className="border-top" />
          <Carousel itemsToShow={1}>
          <div className="recourses-container">
          <div className="border-features" />
          <div className="image1"></div>
          <div className="shadow-resources"></div>
          <div className="flex-resources">
          <div className="logo-resources" />
          {/* <div className="mountains" /> */}
          <h3>Zero Restrictions, Unlimited Content</h3>
          <div className="learn">
            <h4>Learn More</h4>
            <button className="btn">
              <AiOutlineArrowRight />
            </button>
            </div>
            </div>
          </div>
        </Carousel>
        <div className="view">
              <h4>View Blog</h4>
              <button className="btn">
                <AiOutlineArrowRight />
              </button>
            </div> 
        </div>
      </div>
    </div>
  );
};

export default Apps;

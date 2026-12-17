import React from "react";
import "./features.scss";
import { ResorcesData,} from "./Features";
import { Link } from "react-router-dom";
import {AiOutlineArrowRight} from 'react-icons/ai'
import Carousel from 'react-elastic-carousel'

const Featuresmm = () => {
  return (
    <div className="megamenu-four resources-megamenu">
      <div className="mega-top">
        <div className="features">
          <div className="h5">
          <h5>Features</h5>
          </div>
          <div className="mega-map">
          {ResorcesData.map((f) => {
            return (
              <Link key={f.id} to={f.to} className="mega-items">
                <div className="circle" />
                <div className="all">
                <div className="circle1">
                  <div className="circle2"></div>
                  </div>
                </div>
                <div className="mega-icon" style={{content: `url(${f.icon})`}} ></div>
                <div className="resources-column">
                <div className="mega-text">
                  <p>{f.title}</p>
                </div>
                <div className="resources-text">
                    <span>{f.text}</span>
                </div>
                </div>
              </Link>
            )
          })}
          </div>
          <div className="view">
            <h4>View All</h4>
            <button className="btn">
              <AiOutlineArrowRight />
            </button>
          </div>
        </div>
      
        <div className="servers">
          <h6>Tips & tricks</h6>
          <div className="border-top" />
          <Carousel itemsToShow={1}>
          <div className="recourses-container">
          <div className="border-features" />
          <div className="image1"></div>
          <div className="shadow-resources"></div>
          <div className="flex-resources">
          <div className="logo-resources" />
          <h3>Create Your Free NologVPN Account</h3>
          <p>Learn More About How To Create Your Free Nolog Account</p>
          <div className="learn">
            <h4>Learn More</h4>
            <button className="btn">
              <AiOutlineArrowRight />
            </button>
            </div>
            </div>
          </div>
        </Carousel> 
        </div>
      </div>
      </div>
  );
};

export default Featuresmm;

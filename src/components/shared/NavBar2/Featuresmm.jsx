import React from "react";
import "./features.scss";
import { ServicesData } from "./Features";
import { Link } from "react-router-dom";
import {AiOutlineArrowRight} from 'react-icons/ai'

const Featuresmm = () => {
  return (
    <div className="megamenu-four features-megamenu">
      <div className="mega-top">
        <div className="features">
          <div className="h5">
          <h5>Features</h5>
          </div>
          <div className="mega-map">
          {ServicesData.map((f) => {
            return (
              <Link key={f.id} to={f.to} className="mega-items">
                <div className="circle" />
                <div className="all">
                <div className="circle1">
                  <div className="circle2"></div>
                  </div>
                </div>
                <div className="mega-icon" style={{content: `url(${f.icon})`}} ></div>
                <div className="mega-text">
                  <p>{f.title}</p>
                </div>
              </Link>
            )
          })}
          </div>
          <div className="view">
            <h4>View All Features</h4>
            <button className="btn">
              <AiOutlineArrowRight />
            </button>
          </div>
        </div>
      
        <div className="servers">
          <h5> Servers</h5>
          <div className="border-features" />
          <div className="image-map" />
          <div className="spain" />
          <div className="italy" />
          <div className="turkey" />
          <div className="usa" />
          <div className="view1">
            <h4>View Server List</h4>
            <button className="btn">
              <AiOutlineArrowRight />
            </button>
          </div>
        </div>
      </div>
      </div>
  );
};

export default Featuresmm;

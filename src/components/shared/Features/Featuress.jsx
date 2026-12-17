import React from "react";
import "./featuress.scss";
import { FeauturesDt } from "./DataFt";

const Featuress = () => {
  return (
    <div className="featuress-container">
      <div className="flex-features">
        <div className="main-title">
          <button className="btn-one">Features</button>
          <div className="flex-h4">
            <h4 data-aos="fade-down">
              Why Choose <strong>NologVPN?</strong>
            </h4>
          </div>
        </div>
        <div className="featuress-top-banner">
          {FeauturesDt.map((props) => {
            return (
              <div key={props.id} className="featuress-item" data-aos="fade-up">
                <div
                  className="featuress-icon"
                  style={{ content: `url(${props.icon})` }}
                ></div>
                <h3>{props.title}</h3>
                <p>{props.paragraf}</p>
              </div>
            );
          })}
        </div>
        <button className="btn">View All Features</button>
      </div>
    </div>
  );
};

export default Featuress;

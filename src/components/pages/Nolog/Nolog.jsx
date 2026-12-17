import React from "react";
import "../Nolog/nolog.scss";
import { DataNolog } from "./DataNolog";

const Nolog = () => {
  return (
    <div className="nolog-container">
      <div className="top-nolog">
        <div className="text-nolog">
          <h2>Get NologVPN for <strong>all your devices</strong></h2>
          <p>High speed, ultra secure and easy to use. Instant setup. Enjoy a fast and reliable VPN anywhere!</p>
        </div>
        <div className="flex-items-nolog">
          {DataNolog.map((props) => {
            return (
                <div key={props.id} className="wrapper">
                <div className="circle-nolog">
                <div
                  className="nolog-icon"
                  style={{ content: `url(${props.img})` }}
                ></div>
                </div>
                <div className="title-nolog">
                <span>{props.title}</span>
                </div>
                </div>
            )
          })}  
        </div>
      </div>
    </div>
  );
};

export default Nolog;

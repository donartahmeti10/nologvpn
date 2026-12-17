import React from "react";
import "./megamenu3.scss";
import { FlagData } from "./data";

const Megaamenu3 = () => {
  return (
    <div className="nav-megamenu3">
      <div className="border" />
      {FlagData.map((props) => {
        return (
          <div key={props.id} to={props.path} className="megamenu-flag">
            <div
              className="image-megamenu"
              style={{ content: `url(${props.image})` }}
            ></div>{" "}
            <div className="megamenu-text">
              <p>{props.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Megaamenu3;

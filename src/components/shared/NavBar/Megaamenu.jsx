import React from "react";
import "./megamenu.scss";

const Megaamenu = () => {
  return (
    <div className="nav-megamenu">
      <div className="border" />
      <h4>
        When your IP is visible, website knows your location. Get NologVPN to
        hide it.
      </h4>
      <ol>
        <li>
          {" "}
          <div className="dot" /> <span>country</span> <div className="ks" /> <p>"Kosovo"</p>
        </li>
        <li>
          <div className="dot" />
          <span>city:</span> <p>"Prizren"</p>
        </li>
        <li>
          <div className="dot" /> <span>timezone</span> <p>"CEST"</p>
        </li>
        <li>
          {" "}
          <div className="dot" /> <span>localtime</span>{" "}
          <p>"Friday, June 24,2022, 2:06 AM"</p>
        </li>
      </ol>
      <button>Learn More about NologVPN</button>
    </div>
  );
};

export default Megaamenu;

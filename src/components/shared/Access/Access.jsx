import React from "react";
import "./access.scss";

const Access = () => {
  return (
    <div className="access-container">
      <div className="left-side-access">
        <div className="image12"></div>
        <div className="image13"></div>
        <div className="image14"></div>
      </div>
      <div className="right-side-access" data-aos="fade-left">
        <button className="btn-one">Content access</button>
        <h6>Zero Restrictions, <strong>Unlimited Content</strong></h6>
        <p>
          With thousands of servers in undefined countries, you can easily
          access all of your favorite content — shows, music, apps, and more —
          regardless of where you live.
        </p>
        <div className="buttons-access">
          <button className="btn">Access Freedom</button>
        </div>
      </div>
    </div>
  );
};

export default Access;

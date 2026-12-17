import React from "react";
import "./security.scss";
import { FiArrowRight } from "react-icons/fi";

const Security = () => {
  return (
    <div className="security-container">
      <div className="left-side-security" data-aos="fade-right">
        <button className="btn-one">Security</button>
        <h6>
          Unbreakable <strong>VPN Security</strong>
        </h6>
        <p>
          With a strict no-logs policy and a ton of customizable privacy
          features, trust that your data is protected by the most transparent
          and privacy-focused VPN ever created.
        </p>
        <div className="buttons-security">
          <button className="btn">Get Protected Now</button>
          <button className="btn-two">
            Learn more <FiArrowRight />
          </button>
        </div>
      </div>

      <div className="right-side-security">
        <div className="image11"></div>
      </div>
    </div>
  );
};

export default Security;

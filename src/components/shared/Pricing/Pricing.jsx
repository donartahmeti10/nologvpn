import React, { useState } from "react";
import "./pricing.scss";
import { RiArrowLeftRightFill } from "react-icons/ri";
import FirstBoxes from "./FirstBoxes"; // Import your FirstBoxes component
import SecondBoxes from "./SecondBoxes"; // Import your SecondBoxes component

const PricingComponent = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  const togglePricing = () => {
    setIsMonthly(!isMonthly);
  };

  return (
    <div className="pricing-container">
      <div className="top-pricing">
        <button className="btn-one">Pricing</button>
        <h3>Choose the best plan for you</h3>
        <span>
          Premium security. Seriously fast connection. 30-day money-back
          guarantee.
        </span>
      </div>
      <div className="pricing-item" onClick={togglePricing}>
        <span className={isMonthly ? "active" : ""}>Monthly</span>
        <div className="animation" >
          <div className="circle-animation"></div>
        </div>
        <p className={!isMonthly ? "active" : ""}>Annually</p>
      </div>

      {isMonthly ? <FirstBoxes /> : <SecondBoxes />}

      <button className="arrows">
        Compare plans <RiArrowLeftRightFill />
      </button>
    </div>
  );
};

export default PricingComponent;

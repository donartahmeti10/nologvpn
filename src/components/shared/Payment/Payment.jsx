import React from "react";
import './payment.scss'
import { Link } from "react-router-dom";

const Payment = () => {
  return (
    <div className="payment-container">
      <div className="scroll1"></div>
      <div className="scroll2"></div>
      <div className="vpn-trial">
      <div className="circle-payment1">
        <p> <strong>30</strong> DAY</p>
      </div>
      <div className="circle-payment2">
        <span>MONEY-BACK GUARANTEE</span>
      </div>
      </div>
      <div className="payment-item">
        <h2>Risk-free VPN trial</h2>
        <p>
          No “limited” plans. No “trial” restrictions. Enjoy the full-featured
          version of NologVPN with 256-bit encryption, unlimited bandwidth, and
          24/7 customer support, completely risk-free.
        </p>
        <Link to='/nolog'>
      <button className="btn">Get NologVPN</button>
      </Link>
      </div>
    </div>
  );
};

export default Payment;

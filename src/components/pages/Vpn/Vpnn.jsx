import React from "react";
import "../Vpn/Vpnm.scss";

const Vpnn = () => {
  return (
    <div className="vpn-container">
      <div className="top-vpn">
        <div className="text-vpn">
        <h2>What is a VPN?</h2>
        <div className="main-text">
        <p>
          VPN stands for “virtual private network” — a service that protects
          your internet connection and privacy online. It creates an encrypted
          tunnel for your data, protects your online identity by hiding your IP
          address, and allows you to use public Wi-Fi hotspots safely.
        </p>
        </div>
        </div>
        <div className="images">
          <div className="background"></div>
          <div className="bg-white-vpn"></div>
          <div className="bg-vpn"></div>
        </div>
      </div>
    </div>
  );
};

export default Vpnn;

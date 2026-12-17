import React from "react";
import "../../pages/Nolog/getapp.scss";

const GetApp = () => {
  return (
    <div className="getapp-container">
      <div className="right-side1">
        <div className="imaages2"></div>
        <div className="imaages3"></div>
        <div className="imaages4"></div>
        <div className="imaages5"></div>
        <div className="imaages6"></div>
        <div className="imaages7"></div>
      </div>
      <div className="left-side1">
        <h6>
        Download NologVPN app for Windows PC
        </h6>
        <div className="flex-getapp">
            <div className="icon1-getapp">
                <div className="img1-getapp"></div>
            </div>
            <p>The best online experience with the fastest VPN for PC</p>
        </div>
        <div className="flex-getapp">
            <div className="icon2-getapp">
            <div className="img2-getapp"></div>
            </div>
            <p>NologVPN setup for Windows 7 Service Pack 1, Windows 8.1, Windows 10 , and Windows 11</p>
        </div>
        <div className="flex-getapp">
            <div className="icon3-getapp">
            <div className="img3-getapp"></div>
            </div>
            <p>Choose the data you want to protect with split tunneling</p>
        </div>
        <div className="buttons-getapp">
          <button className="btn">Get NologVPN Now</button>
          <button className="btn-getapp">Download App</button>
        </div>
      </div>
    </div>
  );
};

export default GetApp;

import React from "react";
import "./footer.scss";
import { Link } from "react-router-dom";
import { FooterData, FooterData1, FooterData2, FooterData3, FooterData4 } from "./FooterData";
import {MdKeyboardArrowDown} from 'react-icons/md'
import {BsSun, BsMoon} from 'react-icons/bs'
import ModeSwitch from "./ModeSwitch";
import ColorSwitch from "./ColorSwitch";
import SelectLanguage from "../SelectLanguage/SelectLanguage";

const Footer = (props) => {
  return (
    <div className="footer">
      <div className="bg"></div>
      <div className="bg-shadow"></div>
      <div className="top-footer">
        <div className="icon-footer"></div>

        <div className="paragraf">
          <p>Follow us</p>
          <div className="social-network">
            <div className="icon1-footer"></div>
            <div className="icon2-footer"></div>
            <div className="icon3-footer"></div>
            <div className="icon4-footer"></div>
          </div>
        </div>
      </div>
      <div className="middle-footer">
        <div className="table">
        <div className="box">
        <h5>Company</h5>
          {FooterData.map((props) => {
            return(
            <Link key={props.id} to={props.to}>
                <div className="text">
                  <p>{props.title}</p>
                </div>

            </Link>
            )
          })}
        </div>
        <div className="box">
        <h5>Products</h5>
          {FooterData1.map((props) => {
            return(
            <Link key={props.id} to={props.to}>
                <div className="text">
                  <p>{props.title}</p>
                </div>

            </Link>
            )
          })}
        </div>
        <div className="box">
        <h5>Engage</h5>
          {FooterData2.map((props) => {
            return(
            <Link key={props.id} to={props.to}>
                <div className="text">
                  <p>{props.title}</p>
                </div>

            </Link>
            )
          })}
        </div>
        <div className="box">
        <h5>Resources</h5>
          {FooterData3.map((props) => {
            return(
            <Link key={props.id} to={props.to}>
                <div className="text">
                  <p>{props.title}</p>
                </div>

            </Link>
            )
          })}
        </div>
        <div className="box">
        <h5>Follow us</h5>
          {FooterData4.map((props) => {
            return(
            <Link key={props.id} to={props.to}>
                <div className="text">
                  <p>{props.title}</p>
                </div>

            </Link>
            )
          })}
        </div>
        </div>
      </div>

      <div className="socials">
        <div className="wrapper-footer">
        <div className="social1"></div>
        <div className="social2"></div>
        <div className="social3"></div>
        <div className="social4"></div>
        <div className="social5"></div>
        <div className="social6"></div>
        </div>
      </div>

      <div className="last-row">
        <div className="right-reserved">
       <p> © 2023 NologVPN</p>
       <span> All rights reserved</span>
        </div>
        <div className='prefered-theme'>
            Prefered theme: <ColorSwitch />
        </div>
        <div className="languange">
          <SelectLanguage 
          setLanguage={props.setLanguage}
          language={props.language}
          />
          <div className="sun-moon">
          <BsSun />
          <ModeSwitch />
          <BsMoon />
        </div>
        </div>
       
      </div>
    </div>
  );
};

export default Footer;

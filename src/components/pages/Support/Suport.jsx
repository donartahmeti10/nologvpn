import React from "react";
import "../Support/support.scss";
import Carousel from "react-elastic-carousel";
import { SupportData } from "./DataSupport";
import {MdKeyboardArrowRight} from 'react-icons/md'

const breakPoints = [
  { width: 1, itemsToShow: 1 },
  { width: 400, itemsToShow: 2 },
  { width: 800, itemsToShow: 3 },
];

const Suport = () => {

  const carouselRef = React.useRef(null);
  const onNextStart = (currentItem, nextItem) => {
      if (currentItem.index === nextItem.index) {
        carouselRef.current.goTo(0);
      }
  };
  const onPrevStart = (currentItem, nextItem) => {
      if (currentItem.index === nextItem.index) {
        carouselRef.current.goTo('single-slide'.length);
      }
  };
  return (
    <div className="support-container">
      <div className="bg"></div>
      <div className="top-support">
        <span>
          Hi, <strong>how can we help you?</strong>
        </span>
        <Carousel 
        breakPoints={breakPoints}
        ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}
        >
          {SupportData.map((props) => {
            return (
              <div className="all-box">
              <div className="box-support">
                <div className="wrapper-support">
                <div className="circle"></div>
                <div
                  className="support-icons"
                  style={{ content: `url(${props.icon})` }}
                ></div>
                </div>
                <h4>{props.title}</h4>
                <p>{props.paragraf}</p>
                <div className="flex-icon-text">
                <small>{props.link}</small>
                <MdKeyboardArrowRight />
                </div>
              </div>
              </div>
            );
          })}
        </Carousel>
      </div>
    </div>
  );
};

export default Suport;

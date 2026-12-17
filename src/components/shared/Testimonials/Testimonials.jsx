import React from "react";
import "./testimonials.scss";
import Carousel from "react-elastic-carousel";
import { RiDoubleQuotesL, RiDoubleQuotesR } from "react-icons/ri";
import { TestimonialsData } from "./TestimonialsData";

const Testimonials = () => {
  return (
    <div className="testimonials">
      <div className="mega-testimonials">
        <div className="left-side-testimonials">
          <button className="btn-one">Testimonials</button>
           <h1> Trusted By Millions Of <strong>Satisfied Customers</strong></h1>
          <p>
            Don't just take our word for it.
          </p>
          <span>Find out what other people have to
            say about NologVPN.</span>
        </div>

        <div className="right-side-testimonials">
          <Carousel>
            {TestimonialsData.map((props) => {
              return (
                <div key={props.id} className="item-testimonial">
                  <div className="top">
                    <div className="quotes">
                      <RiDoubleQuotesL />
                    </div>
                    <h1>{props.title}</h1>
                    <p>{props.paragraf}</p>
                    <div className="quotes1">
                      <RiDoubleQuotesR />
                    </div>
                  </div>
                  <div className="bottom">
                    <div
                      className="testimonials-icon"
                      style={{ content: `url(${props.image})` }}
                    ></div>
                    <div className="wrap">
                    <span>{props.name}</span>
                    <small>{props.position}</small>
                    </div>
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

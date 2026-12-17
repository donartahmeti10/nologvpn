import React from "react";
import Banner from "../../components/pages/Home/Banner";
import Navbar from "../../components/shared/NavBar/Navbar";
import Navbar2 from "../../components/shared/NavBar2/Navbar2";
import SponsorItem from "../../components/pages/Home/SponsorItem";
import Location from "../../components/shared/Location/Location";
import Appsbanner from "../../components/shared/Apps/Appsbanner";
import Featuress from "../../components/shared/Features/Featuress";
import Payment from "../../components/shared/Payment/Payment";
import Security from "../../components/shared/Security/Security";
import Access from "../../components/shared/Access/Access";
import Pricing from "../../components/shared/Pricing/Pricing";
import Testimonials from "../../components/shared/Testimonials/Testimonials";
import Subscribe from "../../components/shared/Subscribe/Subscribe";
import Footer from "../../components/shared/Footer/Footer";
const Home = () => {
  return (
    <div>
      <Navbar />
      <Navbar2 />
      <Banner />
      <SponsorItem />
      <Location />
      <Appsbanner />
      <Featuress />
      <Payment />
      <Security />
      <Access />
      <Pricing />
      <Testimonials />
      <Subscribe />
      <Footer />
    </div>
  );
};

export default Home;

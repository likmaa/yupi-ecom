"use client"
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import HomeSliderPage from "@/views/Features/HomeSliderPage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const HomeSlider = () => (
  <Layout2Section>
    {/* <Breadcrumb parent="Element" title="Home Slider" /> */}
    <HomeSliderPage />
  </Layout2Section>
);

export default HomeSlider;

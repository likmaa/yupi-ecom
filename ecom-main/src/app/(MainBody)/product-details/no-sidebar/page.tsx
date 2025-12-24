"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import NoSidebarPage from "@/views/Products-Detail/NoSidebarPage";

const NoSlider: NextPage = () => {
  return (
    <Layout2Section>
      {/* <Breadcrumb title="No sidebar" parent="product" /> */}
      <NoSidebarPage />
    </Layout2Section>
  );
};

export default NoSlider;

"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import RightSidebarPage from "@/views/Products-Detail/RightSidebarPage";

const RightSidebar: NextPage = () => {
  return (
    <Layout2Section>
      {/* <Breadcrumb parent="product" title="right sidebar" /> */}
      <section className="section-big-py-space bg-light">
        <RightSidebarPage />
      </section>
    </Layout2Section>
  );
};

export default RightSidebar;

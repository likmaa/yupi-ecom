"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Portfolio from "@/views/Features/Portfolio";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const PortfolioGrid4: NextPage = () => (
  <Layout2Section>
    <Breadcrumb parent="Portfolio" title="Four Grid" />
    <Portfolio cols="isotopeSelector filter col-lg-3 col-sm-6" />
  </Layout2Section>
);

export default PortfolioGrid4;

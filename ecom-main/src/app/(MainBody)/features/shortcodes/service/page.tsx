"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import ServicePage from "@/views/Features/ServicePage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const Service: NextPage = () => (
  <Layout2Section>
    <Breadcrumb parent="Element" title="Service" />
    <ServicePage />
  </Layout2Section>
);

export default Service;

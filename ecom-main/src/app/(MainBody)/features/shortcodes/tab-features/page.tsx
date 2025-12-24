"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import TabFeaturesPage from "@/views/Features/TabFeaturesPage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const TabFeatures: NextPage = () => (
  <Layout2Section>
    <Breadcrumb parent="Element" title="Tab Feature" />
    <TabFeaturesPage />
  </Layout2Section>
);

export default TabFeatures;

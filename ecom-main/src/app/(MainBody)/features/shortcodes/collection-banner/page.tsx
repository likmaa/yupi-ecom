"use client"
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import CollectionBannerPage from "@/views/Features/CollectionBannerPage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const CollectionBanner = () => (
  <Layout2Section>
    {/* <Breadcrumb parent="Element" title="Banner" /> */}
    <CollectionBannerPage />
  </Layout2Section>
);

export default CollectionBanner;

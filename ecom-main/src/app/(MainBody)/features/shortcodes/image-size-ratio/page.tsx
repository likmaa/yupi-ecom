"use client"
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import ImageRatioPage from "@/views/Features/ImageRatioPage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const ImageSizeRatio = () => (
  <Layout2Section>
    <Breadcrumb parent="Element" title="Ratio Image" />
    <ImageRatioPage />
  </Layout2Section>
);

export default ImageSizeRatio;

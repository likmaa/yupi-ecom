"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import TabProduct from "@/views/Products-Detail/tab-product";
import RelatedProducts from "@/views/Products-Detail/related products";
import ImageSwatchPage from "@/views/Products-Detail/imageSwatchPage";

const ImageSwatch: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="image swatch" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <ImageSwatchPage />
        </section>
        <div className="custom-container">
          <TabProduct />
        </div>
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default ImageSwatch;

"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import TabProduct from "@/views/Products-Detail/tab-product";
import RelatedProducts from "@/views/Products-Detail/related products";
import ThubnailBottomPage from "@/views/Products-Detail/ThubnailBottomPage";

const ThubnailBottom: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="Thubnail Bottom" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <ThubnailBottomPage />
        </section>
        <div className="custom-container">
          <TabProduct />
        </div>
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default ThubnailBottom;

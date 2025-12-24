"use client";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import LeftImagePage from "@/views/Products-Detail/leftImagePage";
import RelatedProducts from "@/views/Products-Detail/related products";
import TabProduct from "@/views/Products-Detail/tab-product";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";

const LeftImage: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="left image" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <LeftImagePage />
        </section>
        <div className="custom-container">
          <TabProduct />
        </div>
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default LeftImage;

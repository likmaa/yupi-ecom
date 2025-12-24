"use client";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import FourImagePage from "@/views/Products-Detail/4-ImagesPage";
import RelatedProducts from "@/views/Products-Detail/related products";
import TabProduct from "@/views/Products-Detail/tab-product";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";

const FourImages: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="4 Image" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <FourImagePage />
        </section>
        <div className="custom-container">
          <TabProduct />
        </div>
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default FourImages;

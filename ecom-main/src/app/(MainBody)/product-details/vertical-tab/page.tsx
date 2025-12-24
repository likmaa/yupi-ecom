"use client";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import LeftImagePage from "@/views/Products-Detail/leftImagePage";
import RelatedProducts from "@/views/Products-Detail/related products";
import VerticalTabProduct from "@/views/Products-Detail/vertical-tab-product";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";

const VerticalTab: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="vertical tab" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <LeftImagePage />
        </section>
        <VerticalTabProduct />
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default VerticalTab;

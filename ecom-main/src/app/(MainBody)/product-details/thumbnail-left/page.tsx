"use client";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import RelatedProducts from "@/views/Products-Detail/related products";
import ThumbnailLeftPage from "@/views/Products-Detail/thumbnailLeftPage";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";

const ThumbnailLeft: NextPage = () => {
  return (
    <div className="b-g-light">
      <Layout2Section>
        {/* <Breadcrumb title="Thumbnail Left" parent="product" /> */}
        <section className="section-big-pt-space bg-light">
          <ThumbnailLeftPage />
        </section>
        {/* <RelatedProducts /> */}
      </Layout2Section>
    </div>
  );
};

export default ThumbnailLeft;
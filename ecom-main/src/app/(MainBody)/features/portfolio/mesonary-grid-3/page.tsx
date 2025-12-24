"use client"
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import MasonryGrid from "@/views/Features/Masonry";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const MesonaryGrid3 = () => (
  <Layout2Section>
    <Breadcrumb parent="Masonary" title="Three Grid" />
    <MasonryGrid cols="isotopeSelector filter" masonryGrid={3} />
  </Layout2Section>
);

export default MesonaryGrid3;

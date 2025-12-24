"use client"
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import MasonryGrid from "@/views/Features/Masonry";

const MesonaryGrid2 = () => (
  <Layout2Section>
    <Breadcrumb parent="Masonary" title="Full Width" />
    <MasonryGrid cols="isotopeSelector" masonryGrid={6} fluid={true} />
  </Layout2Section>
);

export default MesonaryGrid2;

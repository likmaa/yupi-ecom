"use client";
import React from "react";
import Layout2Section from "@/views/layouts/layout2";
import MasonryGrid from "@/views/Features/Masonry";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const MesonaryGrid4 = () => (
  <Layout2Section>
    <Breadcrumb parent="Masonary" title="Four Grid" />
    <MasonryGrid cols="isotopeSelector" masonryGrid={4} />
  </Layout2Section>
);

export default MesonaryGrid4;

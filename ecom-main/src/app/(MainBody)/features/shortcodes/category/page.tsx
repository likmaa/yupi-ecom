"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CategoryPage from "@/views/Features/CategoryPage";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const Category: NextPage = () => (
  <Layout2Section>
    {/* <Breadcrumb parent="Element" title="Category" /> */}
    <CategoryPage />
  </Layout2Section>
);

export default Category;

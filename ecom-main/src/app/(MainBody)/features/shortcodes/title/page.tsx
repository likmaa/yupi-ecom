"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import TitlePage from "@/views/Features/title-page";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const TitleClass: NextPage = () => {
  return (
    <Layout2Section>
      <Breadcrumb parent="Element" title="Category" />
      <TitlePage />
    </Layout2Section>
  );
};

export default TitleClass;

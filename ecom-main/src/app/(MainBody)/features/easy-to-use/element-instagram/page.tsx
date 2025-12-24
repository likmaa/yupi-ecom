"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Instagram from "@/views/Features/instagram";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const InstagramElement: NextPage = () => {
  return (
    <Layout2Section>
      <Breadcrumb parent="Element" title="Instagram" />
      <Instagram />
    </Layout2Section>
  );
};

export default InstagramElement;

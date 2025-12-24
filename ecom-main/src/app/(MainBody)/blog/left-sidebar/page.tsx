"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import LeftSidebarPage from "@/views/blog/leftSidebarPage";

const LeftSidebar: NextPage = () => {
  return (
    <Layout2Section>
      <LeftSidebarPage />
    </Layout2Section>
  );
};

export default LeftSidebar;

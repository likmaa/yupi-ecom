"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import RightSidebarPage from "@/views/blog/rightSidebarPage";

const RightSidebar: NextPage = () => {
  return (
    <Layout2Section>
      <RightSidebarPage />
    </Layout2Section>
  );
};

export default RightSidebar;

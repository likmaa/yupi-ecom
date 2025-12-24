"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import NoSidebarPage from "@/views/blog/noSidebarPage";

const NoSidebar: NextPage = () => {
  return (
    <Layout2Section>
      <NoSidebarPage />
    </Layout2Section>
  );
};

export default NoSidebar;

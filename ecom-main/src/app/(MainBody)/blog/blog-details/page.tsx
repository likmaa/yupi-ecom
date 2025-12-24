"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import BlogSidebarPage from "@/views/blog/blogSidebarPage";

const BlogSidebar: NextPage = () => {
  return (
    <Layout2Section>
      <BlogSidebarPage />
    </Layout2Section>
  );
};

export default BlogSidebar;

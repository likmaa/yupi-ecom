"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import FaqPage from "@/views/pages/faqPage";

const Faq: NextPage = () => {
  return (
    <Layout2Section>
      <FaqPage />
    </Layout2Section>
  );
};

export default Faq;

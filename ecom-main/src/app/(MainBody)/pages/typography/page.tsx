"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import TypographyPage from "@/views/pages/typographyPage";

const AboutUs: NextPage = () => {
  return (
    <Layout2Section>
      <TypographyPage />
    </Layout2Section>
  );
};

export default AboutUs;

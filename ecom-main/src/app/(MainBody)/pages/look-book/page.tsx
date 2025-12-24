"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import LookBookPage from "@/views/pages/lookBookPage";

const lookbook: NextPage = () => {
  return (
    <Layout2Section>
      <LookBookPage />
    </Layout2Section>
  );
};

export default lookbook;

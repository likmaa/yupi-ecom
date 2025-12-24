"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import ComparePage from "@/views/pages/compare/comparePage";

const Compare: NextPage = () => {
  return (
    <Layout2Section>
      <ComparePage />
    </Layout2Section>
  );
};

export default Compare;

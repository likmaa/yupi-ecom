"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Pages404 from "@/views/pages/Pages404";

const Page404: NextPage = () => {
  return (
    <Layout2Section>
      <Pages404 />
    </Layout2Section>
  );
};

export default Page404;

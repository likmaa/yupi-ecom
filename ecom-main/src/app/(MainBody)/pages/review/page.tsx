"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import ReviewPage from "@/views/pages/revidewPage";

const Review: NextPage = () => {
  return (
    <Layout2Section>
      <ReviewPage />
    </Layout2Section>
  );
};

export default Review;

"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import WishListPage from "@/views/pages/account/WishListPage";

const WishList: NextPage = () => {
  return (
    <Layout2Section>
      <WishListPage />
    </Layout2Section>
  );
};

export default WishList;

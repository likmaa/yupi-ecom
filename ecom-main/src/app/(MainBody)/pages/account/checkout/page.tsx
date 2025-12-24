"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CheckoutPage from "@/views/pages/account/checkoutPage";

const Checkout: NextPage = () => {
  return (
    <Layout2Section>
      <CheckoutPage />
    </Layout2Section>
  );
};

export default Checkout;

"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import OrderSuccessPage from "@/views/pages/orderSuccess";

const OrderSuccess: NextPage = () => {
  return (
    <Layout2Section>
      <OrderSuccessPage />
    </Layout2Section>
  );
};

export default OrderSuccess;

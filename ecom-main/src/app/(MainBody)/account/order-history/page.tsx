"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import OrderHistoryPage from "@/views/pages/orderHistory";

const OrderHistory: NextPage = () => {
  return (
    <Layout2Section>
      <OrderHistoryPage />
    </Layout2Section>
  );
};

export default OrderHistory;

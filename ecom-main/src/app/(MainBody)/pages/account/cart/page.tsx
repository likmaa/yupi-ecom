"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CartPage from "@/views/pages/account/cartPage";

const Cart: NextPage = () => {
  return (
    <Layout2Section>
      <CartPage />
    </Layout2Section>
  );
};

export default Cart;

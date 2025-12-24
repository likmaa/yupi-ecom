"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import ForgetPasswordPage from "@/views/pages/account/forgetPasswordPage";

const ForgetPassword: NextPage = () => {
  return (
    <Layout2Section>
      <ForgetPasswordPage />
    </Layout2Section>
  );
};

export default ForgetPassword;

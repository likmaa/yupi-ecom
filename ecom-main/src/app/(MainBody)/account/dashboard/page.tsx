"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import DashboardPage from "@/views/pages/account/dashboardPage";

const Dashboard: NextPage = () => {
  return (
    <Layout2Section>
      <DashboardPage />
    </Layout2Section>
  );
};

export default Dashboard;

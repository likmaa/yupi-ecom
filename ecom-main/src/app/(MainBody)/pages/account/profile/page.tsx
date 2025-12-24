"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import ProfilePage from "@/views/pages/account/profilePage";

const Profile: NextPage = () => {
  return (
    <Layout2Section>
      <ProfilePage />
    </Layout2Section>
  );
};

export default Profile;

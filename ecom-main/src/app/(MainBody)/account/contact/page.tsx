"use client";
import Layout2Section from "@/views/layouts/layout2";
import ContactPage from "@/views/pages/account/contactPage";
import { NextPage } from "next";

const Contact: NextPage = () => {
  return (
    <Layout2Section>
      <ContactPage />
    </Layout2Section>
  );
};

export default Contact;

"use client";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import Button from "@/views/Features/button";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";

const ButtonElement: NextPage = () => {
  return (
    <Layout2Section>
      <Breadcrumb parent="Element" title="Button" />
      <Button />
    </Layout2Section>
  );
};

export default ButtonElement;

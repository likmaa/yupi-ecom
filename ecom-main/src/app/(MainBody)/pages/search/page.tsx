"use client"
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import SearchPage from "@/views/pages/searchPage";

const Search: NextPage = () => {
  return (
    <Layout2Section>
      <SearchPage />
    </Layout2Section>
  );
};

export default Search;

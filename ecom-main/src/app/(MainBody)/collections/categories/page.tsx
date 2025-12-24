"use client"
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Breadcrumb from "@/views/Containers/Breadcrumb";
import LeftSidebarCollection from "@/views/Collections/LeftSidebar";

const LeftSidebar: NextPage = () => {
  return (
    <Layout2Section>
      {/* <Breadcrumb parent="Category" title="LeftSidebar" /> */}
      <section className="section-big-pt-space section-big-pb-space ratio_asos bg-light">
        <div className="collection-wrapper">
          <div className="custom-container">
            <LeftSidebarCollection />
          </div>
        </div>
      </section>
    </Layout2Section>
  );
};

export default LeftSidebar;

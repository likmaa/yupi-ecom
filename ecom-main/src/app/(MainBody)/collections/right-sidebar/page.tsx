/* eslint-disable @next/next/no-img-element */
"use client";
import { NextPage } from "next";
import { Row, Col } from "reactstrap";
import Layout2Section from "@/views/layouts/layout2";
import Sidebar from "@/views/Collections/Sidebar";
import NewProduct from "@/views/Collections/NewProduct";
import Collection from "@/views/Collections/Collection";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const RightSidebar: NextPage = () => (
  <Layout2Section>
    <Breadcrumb parent="Category" title="RightSidebar" />
    <section className="section-big-pt-space section-big-pb-space ratio_asos bg-light">
      <div className="collection-wrapper">
        <div className="custom-container">
          <Row>
            {/* Collection */}
            <Collection cols="col-xl-3 col-md-4 col-6 col-grid-box" layoutList="" />
            {/* Sidebar */}
            <Col sm="3" className="collection-filter category-page-side">
              <div className="sticky-sidebar">
                <Sidebar />
                <NewProduct />
                <div className="collection-sidebar-banner">
                  <a href="#">
                    <img src="/images/category/side-banner.png" className="img-fluid " alt="" />
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </section>
  </Layout2Section>
);

export default RightSidebar;

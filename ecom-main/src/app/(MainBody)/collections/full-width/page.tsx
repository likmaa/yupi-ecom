"use client"
import React from "react";
import { Row, Col } from "reactstrap";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CollectionFullWidth from "@/views/Collections/CollectionFullWidth";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const FullWidth: NextPage = () => (
  <Layout2Section>
    {/* <Breadcrumb parent="Category" title="Full Width" /> */}
    <section className="section-big-pt-space bg-light">
      <div className="collection-wrapper">
        <div className="custom-container">
          <Row>
            <Col className="collection-content">
              <CollectionFullWidth />
            </Col>
          </Row>
        </div>
      </div>
    </section>
  </Layout2Section>
);

export default FullWidth;

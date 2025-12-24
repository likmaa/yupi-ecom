"use client";
import React from "react";
import { Row, Col } from "reactstrap";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CollectionMetro from "@/views/Collections/collection-metro";
import Breadcrumb from "@/views/Containers/Breadcrumb";

const Metro: NextPage = () => (
  <Layout2Section>
    {/* <Breadcrumb parent="Category" title="Metro" /> */}
    <section className="section-big-pt-space bg-light">
      <div className="collection-wrapper">
        <div className="custom-container">
          <Row>
            <Col className="collection-content">
              <CollectionMetro />
            </Col>
          </Row>
        </div>
      </div>
    </section>
  </Layout2Section>
);

export default Metro;

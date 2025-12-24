"use client";
// import Breadcrumb from "@/views/Containers/Breadcrumb";
import NoSidebarPage from "@/views/Products-Detail/NoSidebarPage";
// import LeftSidebarPage from "@/views/Products-Detail/leftSidebarPage";
import RelatedProducts from "@/views/Products-Detail/related products";
import Layout2Section from "@/views/layouts/layout2";
import { NextPage } from "next";
import { usePathname } from "next/navigation";

const LeftSidebar: NextPage = () => {
  const pathname = usePathname();
  const symbolRegex = /[!@#\$%\^&\*\(\)_\+\{\}\[\]:;"'<>,.?/\\|`~\-=]/g;
  const [secondPart] = pathname
    .split("/")
    .slice(2)
    .map((item) => item.replace(symbolRegex, " "));

  return (
    <Layout2Section>
      {/* <Breadcrumb title="left sidebar" parent="product" /> */}
      <section className="section-big-pt-space bg-light">
        <NoSidebarPage />
      </section>
      {/* <RelatedProducts /> */}
    </Layout2Section>
  );
};

export default LeftSidebar;

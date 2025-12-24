import React from "react";
import FooterSection from "./widgets";

type FooterProps = {
  layoutLogo: string;
};

const Footer: React.FC<FooterProps> = ({ layoutLogo }) => {
  return (
      <FooterSection layoutLogo={layoutLogo} />
  );
};
export default Footer;

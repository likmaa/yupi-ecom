import { NextPage } from "next";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { CartProvider } from "../../../helpers/cart/cart.provider";
import { FilterProvider } from "../../../helpers/filter/filter.provider";
import Footer from "../../Containers/Footer";
import HeaderContainer from "../../Containers/Header/header2";
import TopBrand from "../widgets/TopBrand";
import Loader from "@/common/Loader";

interface Props {
  children: ReactNode;
}

const Layout1: NextPage<Props> = ({ children }) => {
  const path = usePathname();
  const pathMatch = ["Layouts", "/"];
  useEffect(() => {
    document.documentElement.classList.remove(localStorage.getItem("color")|| "''");
    localStorage.setItem("color", "color-1");
    document.documentElement.classList.add(localStorage.getItem("color")|| "''");
  }, []);
  return (
    <Loader>
      <div>
        <CartProvider>
          <HeaderContainer category={false} cartPopupPosition="top" display="d-none" categoryHeaderClass="" layoutLogo="layout-2" />
          {pathMatch.includes(path) && (
            <section className="brand-panel">
              <div className="brand-panel-box">
                <TopBrand />
              </div>
            </section>
          )}
          <FilterProvider>{children}</FilterProvider>
          <Footer layoutLogo="layout-2" />
        </CartProvider>
      </div>
    </Loader>
  );
};

export default Layout1;

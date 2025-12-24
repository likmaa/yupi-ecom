import React, { useContext, useEffect, useState } from "react";
import { NextPage } from "next";
import { Media } from "reactstrap";
import { useTranslation } from "react-i18next";
import { MenuContext } from "@/helpers/menu/MenuContext";
import { fetchCategory } from "@/services/sliderService";

interface byCategory {
  category: boolean;
}

interface Category {
  _id: string;
  name: string;
  Image?: string;
  image?: string;
  [key: string]: any;
}

const ByCategory: NextPage<byCategory> = ({ category }) => {
  const [showState, setShowState] = useState(category || false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation("common");
  const menuContext = useContext(MenuContext);
  const { leftMenu, setLeftMenu } = menuContext;

  useEffect(() => {
 const loadCategories = async () => {
  try {
    const response = await fetchCategory();
    // console.log(response);
    const categories:any = (response || []).map((cat: any) => ({
      ...cat,
      image: cat.Image,
    }));
    setCategories(categories);
  } catch (err: any) {
    setError(err.message);
  }
};

    loadCategories();
  }, []);

  return (
  
      <div className="nav-block" onClick={() => setShowState(!showState)}>
        <div className="nav-left">
          <nav className="navbar" data-toggle="collapse" data-target="#navbarToggleExternalContent">
            <button className="navbar-toggler" type="button" onClick={() => setShowState(!showState)}>
              <span className="navbar-icon">
                <i className="fa fa-arrow-down"></i>
              </span>
            </button>
            <h5 className="mb-0 text-white title-font"> {t("shopByCategory")}</h5>
          </nav>
          <div className={`collapse nav-desk ${showState ? "show" : ""}`} id="navbarToggleExternalContent">
            <a
              href="#"
              onClick={() => {
                setLeftMenu(!leftMenu);
                document.body.style.overflow = "visible";
              }}
              className={`overlay-cat ${leftMenu ? "showoverlay" : ""}`}
            ></a>
            <ul className={`nav-cat title-font ${leftMenu ? "openmenu" : ""}`}>
              <li
                className="back-btn"
                onClick={() => {
                  setLeftMenu(!leftMenu);
                  document.body.style.overflow = "visible";
                }}
              >
                <a>
                  <i className="fa fa-angle-left"></i>Back
                </a>
              </li>
           {error ? (
  <li className="error-message">{error}</li>
) : (
  (categories || []).slice(0, 11).map((category) => (
    <li key={category._id}>
      <a href={`/collections/categories?category=${category.slug}`}>
        <Media src={category.Image || category.Image} alt={category.name} className="img-fluid" />
        {category.name.toUpperCase()}
      </a>
    </li>
  ))
)}
            </ul>
          </div>
        </div>
      </div>
  
  );
};

export default ByCategory;

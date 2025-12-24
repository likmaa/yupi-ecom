import useMobileSize from "@/utils/isMobile";
import useOutSideClick from "@/utils/outSideClick";
import { NextPage } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Col, Container, Media, Row } from "reactstrap";
import { MenuContext } from "../../../../helpers/menu/MenuContext";
import { fetchCategories } from "../../../../services/apiService";

const MenuBar1: NextPage = () => {
  const menuContext = useContext(MenuContext);
  const { setMenuResponsive } = menuContext;
  const { ref, isComponentVisible, setIsComponentVisible } = useOutSideClick(false);
  const mobileSize = useMobileSize();
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState<string | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const path = usePathname();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await fetchCategories();
        setCategories(categoriesData.slice(0, 12));
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };
    loadCategories();
  }, []);

  const menuData = [
    {
      title: "Home",
      type: "link",
      path: "/"
    },
    {
      title: "Categories",
      type: "sub",
      megaMenu: true,
      children: categories
    },
    {
      title: "Products",
      type: "link",
      path: "/collections/no-sidebar"
    },
    {
      title: "Blog",
      type: "link",
      path: "/blog/no-sidebar"
    }
  ];

  return (
    <>
      {mobileSize && (
        <li>
          <div
            className="mobile-back text-right"
            onClick={() => {
              setMenuResponsive(false);
              document.body.style.overflow = "visible";
            }}
            style={{
              padding: '15px 20px',
              borderBottom: '1px solid #eee',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            <i className="fa fa-angle-left me-2" aria-hidden="true"></i>Back
          </div>
        </li>
      )}
      {menuData.map((menuItem, i) => {
        return (
          <li key={i} className={`${menuItem.megaMenu ? "mega" : ""}`} style={{
            position: 'relative'
          }}>
            {menuItem.type === "link" && (
              <Link href={menuItem?.path ?? "/"} style={{
                color: 'black',
                textDecoration: 'none',
                padding: '15px 20px',
                display: 'block',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '5px'
              }}>
                {menuItem.title}
              </Link>
            )}
            
            {(menuItem.type === "sub" || menuItem.megaMenu) && (
              <button
                type="button"
                className="dark-menu-item has-submenu"
                onClick={() => {
                  setIsComponentVisible(true);
                  setIsOpen(menuItem?.title !== isOpen ? menuItem.title : null);
                }}
                style={{
                  color: 'black',
                  textDecoration: 'none',
                  padding: '15px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  borderRadius: '5px',
                  background: 'none',
                  border: 'none'
                }}
              >
                {menuItem.title}
                <span style={{ marginLeft: '8px', fontSize: '12px' }}>
                  <i className={`fa fa-angle-${isOpen === menuItem.title ? 'up' : 'down'}`}></i>
                </span>
              </button>
            )}

            {/* Categories Mega Menu */}
            {menuItem.megaMenu && menuItem.title === "Categories" && (
              <div 
                ref={ref}
                className={`mega-categories-menu ${isComponentVisible && isOpen === menuItem.title ? "show" : ""}`}
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '0',
                  width: '800px',
                  backgroundColor: 'white',
                  borderRadius: '10px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                  zIndex: 1000,
                  opacity: isComponentVisible && isOpen === menuItem.title ? 1 : 0,
                  visibility: isComponentVisible && isOpen === menuItem.title ? 'visible' : 'hidden',
                  transform: isComponentVisible && isOpen === menuItem.title ? 'translateY(0)' : 'translateY(-10px)',
                  transition: 'all 0.3s ease',
                  padding: '30px',
                  marginTop: '10px'
                }}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '15px',
                  maxHeight: '400px',
                  overflowY: 'auto'
                }}>
                  {categories.map((category) => (
                    <Link 
                      key={category._id}
                      href={`/collections/categories?category=${category.name}`}
                      style={{
                        textDecoration: 'none',
                        color: 'black',
                        padding: '15px',
                        borderRadius: '8px',
                        transition: 'all 0.3s ease',
                        border: '1px solid #f0f0f0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{
                        width: '35px',
                        height: '35px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        flexShrink: 0,
                        backgroundColor: '#f8f9fa'
                      }}>
                        <Media 
                          src={category.Image || '/images/default-category.png'} 
                          alt={category.name} 
                          className="img-fluid" 
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      </div>
                      <span style={{
                        fontSize: '13px',
                        fontWeight: '500',
                        textTransform: 'capitalize'
                      }}>
                        {category.name}
                      </span>
                    </Link>
                  ))}
                </div>
                
                {/* <div style={{
                  marginTop: '20px',
                  textAlign: 'center',
                  borderTop: '1px solid #eee',
                  paddingTop: '20px'
                }}>
                  <Link 
                    href="/collections/categories" 
                    style={{
                      backgroundColor: '#28a745',
                      color: 'white',
                      padding: '10px 25px',
                      borderRadius: '20px',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '14px',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                  >
                    View All Categories
                  </Link>
                </div> */}
              </div>
            )}


            
            {/* Overlay for mega menu */}
            {isComponentVisible && isOpen === menuItem.title && (
              <div 
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(0,0,0,0.3)',
                  zIndex: 999
                }}
                onClick={() => {
                  setIsComponentVisible(false);
                  setIsOpen(null);
                }}
              />
            )}
          </li>
        );
      })}
    </>
  );
};

export default MenuBar1;

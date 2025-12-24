import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import { TabContent, TabPane, Nav, NavItem, NavLink, Row, Col } from "reactstrap";
import ProductBox2 from "../Product-Box/productbox2";
import Slider from "react-slick";
import { CartContext } from "../../../../helpers/cart/cart.context";
import { WishlistContext } from "../../../../helpers/wishlist/wish.context";
import { Skeleton } from "../../../../common/skeleton";
import { fetchSpecialProducts } from "../../../../services/apiService";

const settings = {
  arrows: true,
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 8,
  slidesToScroll: 2,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1700,
      settings: { slidesToShow: 6, slidesToScroll: 2, infinite: true },
    },
    {
      breakpoint: 1400,
      settings: { slidesToShow: 5, slidesToScroll: 2, infinite: true },
    },
    {
      breakpoint: 1200,
      settings: { slidesToShow: 4, slidesToScroll: 2, infinite: true },
    },
    {
      breakpoint: 991,
      settings: { slidesToShow: 3, slidesToScroll: 1, infinite: true },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2, slidesToScroll: 1 },
    },
    {
      breakpoint: 576,
      settings: { slidesToShow: 1, slidesToScroll: 1 },
    },
  ],
};

type TabProductProps = {
  effect?: any;
};

const TabProduct: React.FC<TabProductProps> = ({ effect }) => {
  const { addToWish } = React.useContext(WishlistContext);
  const { addToCart } = React.useContext(CartContext);

  const [activeTab, setActiveTab] = useState<string>("new");
  const [newProducts, setNewProducts] = useState<any[]>([]);
  const [saleProducts, setSaleProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Fetch new products
      const newProductsData = await fetchSpecialProducts({ new: true });
      setNewProducts(newProductsData);
      
      // Fetch sale products
      const saleProductsData = await fetchSpecialProducts({ sale: true });
      setSaleProducts(saleProductsData);
      
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="section-pt-space" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="tab-product-main">
          <div className="tab-prodcut-contain" style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px 0',
            borderRadius: '0 0 50px 50px',
            marginBottom: '30px'
          }}>
            <Nav tabs className="justify-content-center">
              <NavItem>
                <NavLink 
                  className={`tab-link ${activeTab === "new" ? "active" : ""}`} 
                  onClick={() => setActiveTab("new")}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    borderRadius: '25px',
                    padding: '10px 25px',
                    margin: '0 10px',
                    backgroundColor: activeTab === "new" ? '#ff6b6b' : 'transparent',
                    color: activeTab === "new" ? 'white' : '#333',
                    border: '2px solid #ff6b6b',
                    fontWeight: '600'
                  }}
                >
                  New
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink 
                  className={`tab-link ${activeTab === "sale" ? "active" : ""}`} 
                  onClick={() => setActiveTab("sale")}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    borderRadius: '25px',
                    padding: '10px 25px',
                    margin: '0 10px',
                    backgroundColor: activeTab === "sale" ? '#4ecdc4' : 'transparent',
                    color: activeTab === "sale" ? 'white' : '#333',
                    border: '2px solid #4ecdc4',
                    fontWeight: '600'
                  }}
                >
                  Sale
                </NavLink>
              </NavItem>
            </Nav>
          </div>
        </div>
      </section>

      <section className="section-py-space ratio_asos product" style={{ 
        background: 'linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%)',
        paddingBottom: '80px',
        minHeight: '500px'
      }}>
        <div className="custom-container" style={{ position: 'relative' }}>
          {/* <div style={{
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: activeTab === 'new' ? '#ff6b6b' : '#4ecdc4',
            color: 'white',
            padding: '10px 30px',
            borderRadius: '25px',
            fontWeight: 'bold',
            fontSize: '14px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
            zIndex: 5
          }}>
            {activeTab === 'new' ? 'Latest Arrivals' : 'Hot Deals'}
          </div> */}
          <Row>
            <Col className="pe-0">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={activeTab}>
                  <div className="product product-slide-6 product-m no-arrow">
                    {loading ? (
                      <Skeleton />
                    ) : (
                      <Slider {...settings}>
                        {(activeTab === "new" ? newProducts : saleProducts)?.map((itm: any, i: number) => (
                          <div 
                            key={i}
                            style={{
                              padding: '5px',
                              transform: hoveredProduct === i ? 'scale(1.05)' : 'scale(1)',
                              transition: 'all 0.3s ease',
                              zIndex: hoveredProduct === i ? 10 : 1
                            }}
                            onMouseEnter={() => setHoveredProduct(i)}
                            onMouseLeave={() => setHoveredProduct(null)}
                          >
                            <div style={{
                              borderRadius: '15px',
                              overflow: 'hidden',
                              boxShadow: hoveredProduct === i 
                                ? '0 15px 35px rgba(0,0,0,0.15)' 
                                : '0 5px 15px rgba(0,0,0,0.08)',
                              transition: 'all 0.3s ease',
                              backgroundColor: 'white',
                              height: '400px'
                            }}>
                              <ProductBox2
                                hoverEffect={true}
                                newLabel={activeTab === "new"}
                                saleLabel={activeTab === "sale"}
                                {...itm}
                                item={itm}
                                addCart={() => {
                                  addToCart(itm);
                                  // Add visual feedback
                                  const button = document.activeElement as HTMLElement;
                                  if (button) {
                                    button.style.transform = 'scale(0.95)';
                                    setTimeout(() => {
                                      button.style.transform = 'scale(1)';
                                    }, 150);
                                  }
                                }}
                                addWish={() => {
                                  addToWish(itm);
                                  // Add visual feedback
                                  const button = document.activeElement as HTMLElement;
                                  if (button) {
                                    button.style.transform = 'scale(0.95)';
                                    setTimeout(() => {
                                      button.style.transform = 'scale(1)';
                                    }, 150);
                                  }
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </Slider>
                    )}
                  </div>
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
};

export default TabProduct;

/* eslint-disable @next/next/no-img-element */
import { NextPage } from "next";
import Link from "next/link";
import Slider from "react-slick";
import { Col, Row } from "reactstrap";
import { useEffect, useState } from "react";
import { fetchBannerData, BannerData } from "@/services/sliderService";
let settings = {
  autoplay: true,
  autoplaySpeed: 2500,
};

interface slider {
  id: string;
  img1: string;
  title1: string;
  title2: string;
  subTitle1: string;
  btn: string;
  category: string;
}

// interface sliderProps {
//   banner: slider;
// }
const   BannerList: React.FC<slider> = ({id, img1, title1, title2, subTitle1, btn, category }) => {
  // console.log(id, img1, title1, title2, subTitle1, btn, category);
  const [elemOne, setElemOne] = useState({});

  const onMouseHover = (e: any) => {
    const pageX = e.clientX - window.innerWidth / 1;
    const pageY = e.clientY - window.innerHeight / 1;
    let elemOne = {
      transform: "translateX(" + (7 + pageX / 150) + "%) translateY(" + (1 + pageY / 150) + "%)",
    };
    setElemOne(elemOne);
  };
  return (
    <div className="slider-banner" onMouseMove={(e) => onMouseHover(e)} style={{
      position: 'relative',
      height: '400px',
      overflow: 'hidden',
      borderRadius: '10px',
      margin: '10px 0'
    }}>
      <div className="slider-img">
        <ul className="layout2-slide-1">
          <li id="img-1" style={elemOne}>
            <img 
              src={img1?.startsWith('http') ? img1 : `${img1}`} 
              className="img-fluid" 
              alt="slider"
              onError={(e) => {
                e.currentTarget.src = '/images/slider-banner-placeholder.jpg';
              }}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '10px'
              }}
            />
          </li>
        </ul>
      </div>
      <div className="slider-banner-contain" style={{
        position: 'absolute',
        top: '50%',
        left: '50px',
        transform: 'translateY(-50%)',
        zIndex: 2
      }}>
        <div>
          <h4 style={{ color: 'white', fontSize: '18px', marginBottom: '10px' }}>{title1}</h4>
          <h1 style={{ color: 'white', fontSize: '48px', fontWeight: 'bold', marginBottom: '10px' }}>{title2}</h1>
          <h2 style={{ color: 'white', fontSize: '24px', marginBottom: '30px' }}>{subTitle1}</h2>
          <Link
            className="btn btn-rounded"
            href={{
              pathname: "/collections/categories",
              query: {
                category: category,
              },
            }}
            style={{
              // backgroundColor: '#28a745',
              color: 'white',
              padding: '12px 30px',
              borderRadius: '25px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
          >
            {btn || 'Shop Now'}
          </Link>
        </div>
      </div>
    </div>
  );
};

const SilderSection: NextPage = () => {
  const [banners, setBanners] = useState<BannerData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const response = await fetchBannerData();
        console.log(response)
        if(response) {
          setBanners(response);
        }        
      } catch (err: any) {
        setError(err.message);
      }
    };

    loadBanners();
  }, []);
  return (
    
      <section className="theme-slider section-pt-space">        
        <div className="custom-container">
          <Row>
            <Col xl="9" lg="9" className="offset-xl-2 px-abjust">
              <Slider className="slide-1 no-arrow" {...settings}>                
                {error ? (
                  <div style={{ textAlign: 'center', padding: '100px 0' }}>
                    <p>Error loading banners: {error}</p>
                  </div>
                ) : banners.length > 0 ? (
                  banners.map((banner, i) => (
                    <BannerList
                      key={banner._id}
                      id={banner._id}
                      img1={banner.Image}
                      title1={banner.title1}
                      title2={banner.title2}
                      subTitle1={banner.subTitle1}
                      btn={banner.btn}
                      category={banner.category}
                    />
                  ))
                ) : (
                  <div style={{ textAlign: 'center', padding: '100px 0' }}>
                    <p>No banners available</p>
                  </div>
                )}
              </Slider>
            </Col>
            {/* <Col xl="2" sm="3" className="ps-0 offer-banner">
              <div className="offer-banner-img">
                <img src="/images/layout-1/offer-banner.png" alt="offer-banner" className="img-fluid" />
              </div>
              <div className="banner-contain">
                <div>
                  <h5>Special Offer for you</h5>
                  <div className="discount-offer">
                    <h1>50%</h1>
                    <sup>off</sup>
                  </div>
                </div>
              </div>
            </Col> */}
          </Row>
        </div>
      </section>
    
  );
};

export default SilderSection;

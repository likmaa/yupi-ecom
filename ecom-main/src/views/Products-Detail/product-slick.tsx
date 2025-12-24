import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { Col, Media, Row } from "reactstrap";
import ProductDetail from "./product-detail";

interface ProductSlickProps {
  item: any;
  bundle: boolean;
  swatch: boolean;
}

const ProductSlick: React.FC<ProductSlickProps> = ({ item, bundle, swatch }) => {
  const [nav1, setNav1] = useState<Slider | null>();
  const [nav2, setNav2] = useState<Slider | null>();

  let setting = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
  };
  let setting1 = {
    slidesToScroll: 1,
    slidesToShow: 3,
    dots: true,
    centerMode: true,
    focusOnSelect: true,
  };
  const changeColorVar = (img_id: number) => {
    nav1?.slickGoTo(img_id);
  };
  
  // Add imgCover at first index
  const imagesWithCover = item?.images ? [item.imgCover, ...item.images] : [];
  
  useEffect(() => {
    // Initialize zoom after component mounts
    if (typeof window !== 'undefined' && (window as any).$ && (window as any).$.fn.elevateZoom) {
      setTimeout(() => {
        (window as any).$('.image_zoom_cls-0').elevateZoom({
          zoomType: "inner",
          cursor: "crosshair",
          zoomWindowFadeIn: 500,
          zoomWindowFadeOut: 750
        });
      }, 100);
    }
  }, [imagesWithCover]);
  return (
    <>
      <Col lg="5">
        <Slider {...setting} className="product-slick" asNavFor={nav2!} ref={(slider1) => setNav1(slider1)}>
          {imagesWithCover.map((img: any, i: any) => {
            return (
              <div key={i}>
                <Media src={`${img.src || img}`} alt="" className="img-fluid imgCover image_zoom_cls-0" data-zoom-image={`${img.src || img}`} />
              </div>
            );
          })}
        </Slider>
        <Row>
          <Col>
            <Slider {...setting1} className="slider-nav" asNavFor={nav1!} ref={(slider2) => setNav2(slider2)} slidesToShow={imagesWithCover.length >= 3 ? 3 : imagesWithCover.length} >
              {imagesWithCover.map((img: any, i: any) => {
                return (
                  <div key={i} className="thumbnail-wrapper">
                    <Media src={`${img.src || img}`} alt="" className="img-fluid imgCover thumbnail-image" style={{width: '80px', height: '80px', objectFit: 'cover'}} />
                  </div>
                );
              })}
            </Slider>
          </Col>
        </Row>
      </Col>
      <Col lg="7" className="rtl-text">
        <ProductDetail item={item} changeColorVar={changeColorVar} bundle={bundle} swatch={swatch} />
      </Col>
    </>
  );
};

export default ProductSlick;

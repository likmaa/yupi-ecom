import { NextPage } from "next";
import Slider from "react-slick";
import { Col, Container, Media, Row } from "reactstrap";
import React, { useEffect, useState } from "react";
import { fetchCategory, CategoryList } from "@/services/sliderService";
var settings = {
  dots: false,
  infinite: true,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 6,
  responsive: [
    {
      breakpoint: 1367,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        infinite: true,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        infinite: true,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
  ],
};

const Category:NextPage<any> = () => {
  const [categoryList, setCategoryList] = useState<CategoryList[]>([]);
    const [error, setError] = useState<string | null>(null);
  useEffect(() => {
      const loadCategories = async () => {
       try {
           const response = await fetchCategory();
           const categories = response.map((cat: any) => ({
             ...cat,
             image: cat.Image, 
           }));
           setCategoryList(categories);
         } catch (err: any) {
           setError(err.message);
         }
      };
  
      loadCategories();
    }, []);
  return (
    <Container>
      <Row>
        <Col>
          <div className="slide-6 no-arrow">
            <Slider {...settings}>
              {categoryList.map((data, i) => (
                <div key={i}>
                  <div className="category-contain">
                    <a href="#">
                      <div className="img-wrapper">
                        <Media src={data.Image} alt={data.name} width={110} height={110} className="img-fluid" />
                      </div>
                      <div>
                        <div className="btn-rounded">{data.name.toUpperCase()}</div>
                      </div>
                    </a>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Category;

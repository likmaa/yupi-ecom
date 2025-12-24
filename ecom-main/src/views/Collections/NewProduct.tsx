import { NextPage } from "next";
import Slider from "react-slick";
import { Media } from "reactstrap";
import { useEffect, useState } from "react";
import { fetchSpecialProducts, Product } from "@/services/apiService";

var bestSellerSetting = {
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
      },
    },
  ],
};

const NewProduct: NextPage = () => {
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNewProducts = async () => {
      try {
        setLoading(true);
        const products = await fetchSpecialProducts({ new: true });
        setNewProducts(products.slice(0, 6)); // Limit to 6 products
      } catch (error) {
        console.error('Failed to load new products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNewProducts();
  }, []);

  if (loading) {
    return (
      <div className="theme-card creative-card creative-inner">
        <h5 className="title-border">new product</h5>
        <div>Loading...</div>
      </div>
    );
  }

  return (
  <div className="theme-card creative-card creative-inner">
    <h5 className="title-border">new product</h5>
    <div className="offer-slider slide-1">
      <Slider {...bestSellerSetting}>
        {newProducts.length > 0 && (
          <>
            <div>
              {newProducts.slice(0, 3).map((product, index) => (
                <div className="media" key={index}>
                  <a href={`/product/${product._id}`}>
                    <Media 
                      className="img-fluid" 
                      src={`${product.images[0]?.src || 'placeholder.jpg'}`} 
                      alt={product.title} 
                    />
                  </a>
                  <div className="media-body align-self-center">
                    <div className="rating">
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                    </div>
                    <a href={`/product/${product._id}`}>
                      <h6>{product.title}</h6>
                    </a>
                    <h4>₹{product.price}</h4>
                  </div>
                </div>
              ))}
            </div>
            {newProducts.length > 3 && (
              <div>
                {newProducts.slice(3, 6).map((product, index) => (
                  <div className="media" key={index + 3}>
                    <a href={`/product/${product._id}`}>
                      <Media 
                        className="img-fluid" 
                        src={`${product.images[0]?.src || 'placeholder.jpg'}`} 
                        alt={product.title} 
                      />
                    </a>
                    <div className="media-body align-self-center">
                      <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                      </div>
                      <a href={`/product/${product._id}`}>
                        <h6>{product.title}</h6>
                      </a>
                      <h4>₹{product.price}</h4>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </Slider>
    </div>
  </div>
  
  );
};

export default NewProduct;

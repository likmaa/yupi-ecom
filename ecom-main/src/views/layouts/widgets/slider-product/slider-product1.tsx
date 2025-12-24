import React, { useEffect, useState, useContext } from "react";
import Slider from "react-slick";
import { Skeleton } from "../../../../common/skeleton";
import { CartContext } from "../../../../helpers/cart/cart.context";
import { WishlistContext } from "../../../../helpers/wishlist/wish.context";
import ProductBox from "../Product-Box/productbox";
import { fetchAllProducts } from "../../../../services/apiService";

let settings = {
  arrows: true,
  dots: false,
  infinite: true,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,
  adaptiveHeight: true,
  autoplay: true,
  autoplaySpeed: 2500,
  responsive: [
    { breakpoint: 1700, settings: { slidesToShow: 5, slidesToScroll: 5, infinite: true } },
    { breakpoint: 1200, settings: { slidesToShow: 4, slidesToScroll: 4, infinite: true } },
    { breakpoint: 991, settings: { slidesToShow: 3, slidesToScroll: 3, infinite: true } },
    { breakpoint: 576, settings: { slidesToShow: 2, slidesToScroll: 2 } },
  ],
};

type ProductBox1Props = {
  hoverEffect: any;
};

function mapApiProductToProductType(apiProduct: any) {
  return {
    id: apiProduct._id || apiProduct.id,
    title: apiProduct.title,
    new: apiProduct.isFeatured,
    sale: apiProduct.isOnSale,
    price: apiProduct.price,
    discount: apiProduct.priceAfterDiscount
      ? Math.round(100 - (apiProduct.priceAfterDiscount / apiProduct.price) * 100)
      : 0,
    stock: apiProduct.quantity,
    images: [
      { src: apiProduct.imgCover },
      ...(apiProduct.images || []).map((img: string) => ({ src: img }))
    ],
    layout: "grid",
    addCart: () => {},
    addWish: () => {},
    // hoverEffect: "",
    item: apiProduct,
    type: [],
  };
}

const ProductBox1: React.FC<ProductBox1Props> = ({ hoverEffect }) => {
  const { addToWish } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const allProducts = await fetchAllProducts();
        setProducts(allProducts);
      } catch (err) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="product product-slide-6 product-m no-arrow ratio_asos">
      <div>
        {loading || products.length === 0 ? (
          <Skeleton />
        ) : (
          <Slider {...settings}>
            {products.map((itm: any, i: number) => {
              const mappedProduct = mapApiProductToProductType(itm);
              return (
                <div key={i}>
                  <ProductBox
                    hoverEffect={hoverEffect}
                    newLabel={mappedProduct.new}
                    {...mappedProduct}
                    imgCover={itm.imgCover || itm.images[0]?.src || itm.images[0]}
                    item={itm}
                    addCart={() => addToCart(itm)}
                    addWish={() => addToWish(itm)}
                  />
                </div>
              );
            })}
          </Slider>
        )}
      </div>
    </div>
  );
};
export default ProductBox1;
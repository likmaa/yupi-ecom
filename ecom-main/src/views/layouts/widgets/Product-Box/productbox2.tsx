/* eslint-disable @next/next/no-img-element */
import React, { Fragment, useState, useContext, useEffect } from "react";
import { Input, Modal, ModalBody } from "reactstrap";
import { CartContext } from "../../../../helpers/cart/cart.context";
import Masonry from "react-masonry-css";
import { CurrencyContext } from "../../../../helpers/currency/CurrencyContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Img from "@/utils/BgImgRatio";

// API-based product type
export interface VariantType {
  color: string;
  size: string;
  _id: string;
  id: string;
}

export interface ProductType {
  _id: string;
  id: string;
  title: string;
  imgCover: string;
  images: string[];
  description: string;
  price: number;
  priceAfterDiscount: number | null;
  quantity: number;
  sold: number;
  category: string;
  subcategory: string;
  brand: string;
  variants: VariantType[];
  isFeatured: boolean;
  isOnSale: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  reviews: any[];
}

interface ProductBox2Props {
  item: ProductType;
  addCart: Function;
  addWish: Function;
  incrementQty: Function;
  hoverEffect: any;
  layout?: string;
  discount?: number;
  stock?: number;
  newLabel?: boolean;
  sale?: boolean;
  type?: Array<string>;
}

const ProductBox2: React.FC<ProductBox2Props> = (data) => {
  const { cartItems, updateQty, removeFromCart } = useContext(CartContext);
  const currencyContext = useContext(CurrencyContext);
  const [openQty, setOpenQty] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [stock1, setstock] = useState("InStock");
  const router = useRouter();
  const [modal, setModal] = useState(false);
  const uniqueSize: any[] = [];
  const { selectedCurr } = currencyContext;
  const titleProps = data.item.title.split(" ").join("");

  const minusQty = () => {
    if (quantity > 1) {
      setstock("InStock");
      const qty = quantity - 1;
      setQuantity(qty);
      updateQty(data.item, qty);
    } else {
      setOpenQty(false);
      removeFromCart(data.item);
    }
  };

  const plusQty = () => {
    if (+data.item.quantity > +quantity) {
      const qty = quantity + 1;
      setQuantity(qty);
      updateQty(data.item, qty);
    } else {
      setstock("Out of Stock !");
    }
  };

  const QuickView = () => {
    setModal(!modal);
  };

  const clickProductDetail = () => {
    router.push(`/product-details/${data.item._id || data.item.id}-${titleProps}`);
  };

  useEffect(() => {
    cartItems.filter((elem: any) => {
      if (elem.id === data.item.id) setQuantity(elem.qty);
    });
  }, [cartItems, data.item.id]);

  // Collect unique sizes from variants
  if (data.item.variants) {
    data.item.variants.forEach((vari: VariantType) => {
      if (vari.size && !uniqueSize.includes(vari.size)) uniqueSize.push(vari.size);
    });
  }

  return (
    <Fragment>
      {/* <Masonry className="masonary-banner-main"> */}
        <div className="product-box">
          <div className="product-imgbox">
            {/* {data.item.imgCover} */}
            <div className="product-front" onClick={clickProductDetail}>
              <Img src={data.item.imgCover} className="img-fluid" alt={data.item.title} />
            </div>
            {/* <ul className="product-thumb-list">
            {images.map((pic: { src: string }, i: React.Key | null | undefined) => (
              <li className={`grid_thumb_img ${pic.src === imgsrc ? "active" : ""}`} key={i}>
                <a>
                  <Img
                    src={`/images/${pic.src}`}
                    className="img-fluid"
                    onMouseEnter={() => imgChange(pic.src)}
                    alt={pic.src}
                    onClick={() => {
                      imgChange(pic.src);
                    }}
                  />
                </a>
              </li>
            ))}
          </ul> */}
            <div className={`product-icon ${data.hoverEffect}`}>
              <button onClick={() => data.addCart(data.item)}>
                <i className="ti-bag" aria-hidden="true"></i>
              </button>
              <a onClick={() => data.addWish(data.item)}>
                <i className="ti-heart" aria-hidden="true"></i>
              </a>
              <a href="#" data-toggle="modal" data-target="#quick-view" title="Quick View" onClick={QuickView}>
                <i className="ti-search" aria-hidden="true"></i>
              </a>
              {/* Remove compare if not used */}
            </div>
            {data.item.isFeatured && (
              <div className="new-label1">
                <div>New</div>
              </div>
            )}
            {data.item.isOnSale && <div className="on-sale1">on sale</div>}
            {data.item.quantity <= 0 ? <span>Out Of Stock</span> : ""}
            {stock1 !== "InStock" ? <span>Out Of Stock</span> : ""}
          </div>
          <div className="product-detail detail-inline ">

            <ul className="rating-star">
              {[...Array(5)].map((_, i) => (
                <li key={i}>
                  <i className="fa fa-star"></i>
                </li>
              ))}
            </ul>
            <Link href={`/product-details/${data.item._id || data.item.id}-${titleProps}`}>
              <h6 className="price-title text-black">{data.item.title}</h6>
            </Link>
            <span className="detail-right">
              <div className="check-price">
                {selectedCurr.symbol}
              {(data.item.price * selectedCurr.value).toFixed(2)}
              {data.item.priceAfterDiscount && (
               <div className="price">
                <div className="price">
                  {selectedCurr.symbol}
                  {(data.item.priceAfterDiscount * selectedCurr.value).toFixed(2)}
                </div>
                </div>
              )}
              </div>
            </span>
          </div>
          {/* <div className="addtocart_btn">
            <button
              className="add-button add_cart"
              title="Add to cart"
              onClick={() => {
                data.item.quantity > 0 ? (setOpenQty(true), updateQty(data.item, quantity)) : "";
              }}>
              add to cart
            </button>
            <div className={`qty-box cart_qty ${openQty ? "open" : ""}`}>
              <div className="input-group">
                <button type="button" className="btn quantity-left-minus" data-type="minus" data-field="" onClick={minusQty}>
                  <i className="fa fa-minus" aria-hidden="true"></i>
                </button>
                <Input type="text" name="quantity" value={quantity} className="form-control input-number qty-input" readOnly />
                <button type="button" className="btn quantity-right-plus" data-type="plus" data-field="" onClick={plusQty}>
                  <i className="fa fa-plus" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div> */}
        </div>
      {/* </Masonry> */}
      <Modal className="fade bd-example-modal-lg theme-modal show quick-view-modal" isOpen={modal} toggle={QuickView} centered size="lg">
        <ModalBody>
          <button type="button" className="close" onClick={QuickView}>
            <span>&times;</span>
          </button>
          <div className="row">
            <div className="col-lg-6 col-xs-12">
              <div className="quick-view-img">
                <img
                  src={data.item.images && data.item.images.length > 0 ? data.item.images[0] : data.item.imgCover}
                  alt={data.item.title}
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="col-lg-6 rtl-text">
              <div className="product-right">
                <h2>{data.item.title}</h2>
                <h3>
                  {selectedCurr.symbol}
                  {(data.item.price * selectedCurr.value).toFixed(2)}
                </h3>
                {data.item.priceAfterDiscount && (
                  <h4>
                    {selectedCurr.symbol}
                    {(data.item.priceAfterDiscount * selectedCurr.value).toFixed(2)}
                  </h4>
                )}
                <div className="border-product">
                  <h6 className="product-title">product details</h6>
                  <p>{data.item.description}</p>
                </div>
                <div className="product-description border-product">
                  <div className="size-box">
                    <ul>
                      {uniqueSize.map((size, i) => (
                        <li key={i}>
                          <a href="#" onClick={(e) => e.preventDefault()}>
                            {size}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {stock1 !== "InStock" ? <span className="instock-cls">Out Of Stock</span> : ""}
                  <h6 className="product-title">quantity</h6>
                  <div className="qty-box">
                    <div className="input-group">
                      <span className="input-group-prepend">
                        <button type="button" className="btn quantity-left-minus" onClick={minusQty}>
                          <i className="ti-angle-left"></i>
                        </button>
                      </span>
                      <input type="text" name="quantity" className="form-control input-number" value={quantity} readOnly />
                      <span className="input-group-prepend">
                        <button type="button" className="btn quantity-right-plus" onClick={plusQty}>
                          <i className="ti-angle-right"></i>
                        </button>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="product-buttons">
                  <a href="#" className="btn btn-normal" onClick={() => data.addCart(data.item)}>
                    add to cart
                  </a>
                  <a href="#" className="btn btn-normal" onClick={clickProductDetail}>
                    view detail
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </Fragment>
  );
};
export default ProductBox2;
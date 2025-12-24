/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from "react";
import { NextPage } from "next";
import { CartContext } from "../../../helpers/cart/cart.context";
import Breadcrumb from "../../../views/Containers/Breadcrumb";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";

const CartPage: NextPage = () => {
  const { cartItems, updateQty, removeFromCart, cartTotal } = React.useContext(CartContext);
  const { selectedCurr } = React.useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;
  const [quantityError, setQuantityError] = useState<Boolean>(false);
  const [localTotal, setLocalTotal] = useState(cartTotal);
  const [removingItem, setRemovingItem] = useState<string | null>(null);

  useEffect(() => {
    const total = cartItems.reduce((sum: number, item: any) => sum + (item.price * item.qty), 0);
    setLocalTotal(total);
  }, [cartItems]);
  const handleQtyUpdate = (item:any, quantity:any) => {
    if (quantity >= 1) {
      setQuantityError(false);
      updateQty(item, quantity);
    } else {
      setQuantityError(true);
    }
  };

  const handleRemoveItem = (item: any) => {
    setRemovingItem(item.id);
    setTimeout(() => {
      removeFromCart(item);
      setRemovingItem(null);
    }, 300);
  };
  return (
    <>
      {/* <Breadcrumb parent="home" title="cart" /> */}
      <section className="cart-section section-big-py-space bg-light">
        <div className="custom-container">
          {cartItems && cartItems.length > 0 ? (
            <>
              <div className="row">
                <div className="col-sm-12">
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    overflow: 'hidden',
                    marginBottom: '30px',
                    padding: '20px 0px'
                  }}>
                  <table className="table cart-table table-responsive-xs" style={{ margin: 0 }}>
                    <thead>
                      <tr className="table-head">
                        <th scope="col">image</th>
                        <th scope="col">product name</th>
                        <th scope="col">price</th>
                        <th scope="col">quantity</th>
                        <th scope="col">action</th>
                        <th scope="col">total</th>
                      </tr>
                    </thead>
                    {cartItems.map((item:any, index:number) => (
                      <tbody key={`cart-list-${index}`}>
                        <tr>
                          <td>
                            <a href="#" onClick={(e) => e.preventDefault()}>
                              <img src={`${item.images[0]?.src || item.images[0]}`} alt="cart" className=" " />
                            </a>
                          </td>
                          <td>
                            <a href="#" onClick={(e) => e.preventDefault()}>
                              {item.title}
                            </a>
                            <div className="mobile-cart-content row">
                              <div className="col-xs-3 col-3">
                                <div className="qty-box">
                                  <div className="input-group">
                                    <input type="text" name="quantity" onChange={(e) => updateQty(item, parseInt(e.target.value) || 1)} className="form-control input-number" defaultValue={item.qty} />
                                  </div>
                                </div>
                              </div>
                              <div className="col-xs-3 col-3">
                                <h2 className="td-color">
                                  {symbol}
                                  {item.price}
                                </h2>
                              </div>
                              <div className="col-xs-3 col-3">
                                <h2 className="td-color">
                                  <a href="#" className="icon" onClick={(e) => e.preventDefault()}>
                                    <i className="ti-close"></i>
                                  </a>
                                </h2>
                              </div>
                            </div>
                          </td>
                          <td>
                            <h2>
                              {symbol}
                              {item.price}
                            </h2>
                          </td>
                          <td>
                            <div className="qty-box">
                              <div className="input-group">
                                <input
                                  type="number"
                                  name="quantity"
                                  onChange={(e) => handleQtyUpdate(item, parseInt(e.target.value) || 1)}
                                  className="form-control input-number"
                                  defaultValue={item.qty}
                                  style={{ borderColor: quantityError ? "red" : "" }}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <button
                              onClick={() => handleRemoveItem(item)}
                              style={{
                                backgroundColor: '#dc3545',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                              }}>
                              <i className="ti-close"></i>
                            </button>
                          </td>
                          <td>
                            <h2 className="td-color">
                              {symbol}
                              {(item.total * value).toFixed(2)}
                            </h2>
                          </td>
                        </tr>
                      </tbody>
                    ))}
                  </table>
                  </div>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    padding: '30px',
                    marginBottom: '30px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ color: 'black', fontWeight: 'bold', margin: 0, textTransform: 'capitalize' }}>Total Price:</h3>
                      <h2 style={{ color: '#28a745', fontWeight: 'bold', margin: 0, fontSize: '28px' }}>{symbol}{(localTotal * value).toFixed(2)}</h2>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row cart-buttons">
                <div className="col-12 text-center">
                  <a href="/" className="btn" style={{
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '25px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    marginRight: '20px',
                    textTransform: 'capitalize',
                    transition: 'all 0.3s ease'
                  }}>
                    Continue Shopping
                  </a>
                  <a href="/account/checkout" className="btn" style={{
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '25px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    textTransform: 'capitalize',
                    transition: 'all 0.3s ease'
                  }}>
                    Proceed to Checkout
                  </a>
                </div>
              </div>
            </>
          ) : (
            <div className="col-sm-12">
              <div style={{
                backgroundColor: 'white',
                borderRadius: '15px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                padding: '60px 40px',
                textAlign: 'center'
              }}>
                <img src={`static/images/icon-empty-cart.png`} className="img-fluid mb-4" alt="" style={{ maxWidth: '150px' }} />
                <h3 style={{ color: 'black', fontWeight: 'bold', marginBottom: '15px' }}>
                  <strong>Your Cart is Empty</strong>
                </h3>
                <h4 style={{ color: '#666', marginBottom: '30px' }}>Explore more and add some items to your cart.</h4>
                <a href="/" className="btn" style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '15px 40px',
                  borderRadius: '25px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  textTransform: 'capitalize'
                }}>Start Shopping</a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CartPage;

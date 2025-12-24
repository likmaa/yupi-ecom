/* eslint-disable @next/next/no-img-element */
import React, { Fragment, useState, useEffect } from "react";
import { NextPage } from "next";
import { Media, Row, Col } from "reactstrap";
import Breadcrumb from "../../views/Containers/Breadcrumb";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";

const OrderSuccessPage: NextPage = () => {
  const [showAnimation, setShowAnimation] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const items = JSON.parse(localStorage.getItem("order-success-items")?? '[]');
  const orderTotal = parseFloat(localStorage.getItem("order-total") ?? '0');
  const billingDetails = JSON.parse(localStorage.getItem("billing-details") ?? '{}');
  const { selectedCurr } = React.useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;

  useEffect(() => {
    setShowAnimation(true);
    setTimeout(() => setShowDetails(true), 500);
  }, []);
  var currentDate: any = new Date();
  currentDate.setDate(currentDate.getDate() + 1);
  const getDateFormate = () => {
    var currentDate: any = new Date();
    var temp = new Date(currentDate.setDate(currentDate.getDate() + 1));
    return temp.getDate() + "/" + (temp.getMonth() + 1) + "/" + temp.getFullYear();
  };
  return (
    <>
      {/* <!-- thank-you section start --> */}
      {/* <Breadcrumb title="order-success" parent="home" /> */}
      {/* <!-- Section ends --> */}

      {/* <!-- order-detail section start --> */}
      <section className="section-big-py-space mt--5 bg-light" style={{ color: 'black' }}>
        <div className="custom-container">
          {/* Success Animation */}
          <div className="text-center mb-5">
            <div className={`success-checkmark ${showAnimation ? 'animate' : ''}`} style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#28a745',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: showAnimation ? 'scale(1)' : 'scale(0)',
              transition: 'transform 0.5s ease-in-out'
            }}>
              <i className="fa fa-check" style={{ color: 'white', fontSize: '40px' }}></i>
            </div>
            <h2 style={{ color: 'black', fontWeight: 'bold' }}>Order Placed Successfully!</h2>
            <p style={{ color: '#666', fontSize: '18px' }}>Thank you for your purchase. Your order is being processed.</p>
          </div>
          {items && items.length > 0 ? (
            <Row className={`${showDetails ? 'fade-in' : 'fade-out'}`} style={{
              opacity: showDetails ? 1 : 0,
              transform: showDetails ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease-in-out'
            }}>
              <Col lg="6">
                <div className="product-order" style={{ 
                  backgroundColor: 'white', 
                  padding: '30px', 
                  borderRadius: '10px', 
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  marginBottom: '20px'
                }}>
                  <h3 style={{ color: 'black', fontWeight: 'bold', marginBottom: '25px', textTransform: 'capitalize' }}>Your Order Details</h3>
                  <Row className="product-order-detail g-3">
                    {items.map((item:any, i:number) => {
                      return (
                        <Fragment key={i}>
                          <Col xs="3">
                            {/* <Media src={`/images/${item.images[0].src}`} alt="" className="img-fluid " /> */}
                          </Col>
                          <Col xs="3" className="order_detail">
                            <div>
                              <h4 style={{ color: 'black', fontWeight: '600', fontSize: '14px', textTransform: 'capitalize' }}>Product Name</h4>
                              <h5 style={{ color: 'black', fontWeight: '500' }}>{item.title}</h5>
                            </div>
                          </Col>
                          <Col xs="3" className="order_detail">
                            <div>
                              <h4 style={{ color: 'black', fontWeight: '600', fontSize: '14px', textTransform: 'capitalize' }}>Quantity</h4>
                              <h5 style={{ color: 'black', fontWeight: '500' }}>{item.qty}</h5>
                            </div>
                          </Col>
                          <Col xs="3" className="order_detail">
                            <div>
                              <h4 style={{ color: 'black', fontWeight: '600', fontSize: '14px', textTransform: 'capitalize' }}>Price</h4>
                              <h5 style={{ color: 'black', fontWeight: '500' }}>
                                {symbol}
                                {(item.total * value).toFixed(2)}
                              </h5>
                            </div>
                          </Col>
                        </Fragment>
                      );
                    })}
                  </Row>

                  <div className="final-total" style={{
                    borderTop: '2px solid #28a745',
                    paddingTop: '20px',
                    marginTop: '20px',
                    backgroundColor: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '8px'
                  }}>
                    <h3 style={{ color: 'black', fontWeight: 'bold', textTransform: 'capitalize' }}>
                      Total{" "}
                      <span style={{ color: '#28a745', float: 'right' }}>
                        {symbol} {(orderTotal * value).toFixed(2)}
                      </span>
                    </h3>
                  </div>
                </div>
              </Col>
              <Col lg="6">
                <div className="row order-success-sec" style={{
                  backgroundColor: 'white',
                  padding: '30px',
                  borderRadius: '10px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  marginBottom: '20px'
                }}>
                  <div className="col-sm-6">
                    <h4 style={{ color: 'black', fontWeight: 'bold', marginBottom: '20px', textTransform: 'capitalize' }}>Summary</h4>
                    <ul className="order-detail" style={{ listStyle: 'none', padding: 0 }}>
                      <li style={{ color: 'black', marginBottom: '10px', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                        <strong>Order ID:</strong> {billingDetails.orderId || 'N/A'}
                      </li>
                      <li style={{ color: 'black', marginBottom: '10px', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                        <strong>Order Date:</strong> {billingDetails.orderDate ? new Date(billingDetails.orderDate).toLocaleDateString() : 'N/A'}
                      </li>
                      <li style={{ color: 'black', marginBottom: '10px', padding: '8px 0' }}>
                        <strong>Order Total:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>{symbol}{(orderTotal * value).toFixed(2)}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="col-sm-6">
                    <h4 style={{ color: 'black', fontWeight: 'bold', marginBottom: '20px', textTransform: 'capitalize' }}>Shipping Address</h4>
                    <ul className="order-detail" style={{ listStyle: 'none', padding: 0 }}>
                      <li style={{ color: 'black', marginBottom: '8px' }}>{billingDetails.firstName} {billingDetails.lastName}</li>
                      <li style={{ color: 'black', marginBottom: '8px' }}>{billingDetails.address}</li>
                      <li style={{ color: 'black', marginBottom: '8px' }}>{billingDetails.city}, {billingDetails.state}</li>
                      <li style={{ color: 'black', marginBottom: '8px' }}>{billingDetails.country}, {billingDetails.pincode}</li>
                      <li style={{ color: 'black', marginBottom: '8px' }}><strong>Contact:</strong> {billingDetails.phone}</li>
                    </ul>
                  </div>
                  <div className="col-sm-12 payment-mode" style={{ marginTop: '20px' }}>
                    <h4 style={{ color: 'black', fontWeight: 'bold', marginBottom: '15px', textTransform: 'capitalize' }}>Payment Method</h4>
                    <div style={{
                      backgroundColor: '#d4edda',
                      border: '1px solid #c3e6cb',
                      borderRadius: '8px',
                      padding: '15px'
                    }}>
                      <p style={{ color: 'black', margin: 0, fontWeight: '500' }}>
                        <i className="fa fa-wallet" style={{ color: '#28a745', marginRight: '10px' }}></i>
                        Paid via Wallet Balance. Transaction completed successfully.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="delivery-sec" style={{
                      backgroundColor: '#fff3cd',
                      border: '1px solid #ffeaa7',
                      borderRadius: '8px',
                      padding: '20px',
                      marginTop: '20px',
                      textAlign: 'center'
                    }}>
                      <h3 style={{ color: 'black', fontWeight: 'bold', marginBottom: '10px', textTransform: 'capitalize' }}>Expected Delivery Date</h3>
                      <h2 style={{ color: '#e17055', fontWeight: 'bold', fontSize: '24px' }}>
                        <i className="fa fa-truck" style={{ marginRight: '10px' }}></i>
                        {getDateFormate()}
                      </h2>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          ) : (
            <div className="col-sm-12">
              <div>
                <div className="col-sm-12 empty-cart-cls text-center" style={{
                  backgroundColor: 'white',
                  padding: '50px',
                  borderRadius: '10px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}>
                  <img src={`static/images/icon-empty-cart.png`} className="img-fluid mb-4" alt="" />
                  <h3 className="mb-3" style={{ color: 'black', fontWeight: 'bold' }}>
                    <strong>You haven't placed any order yet</strong>
                  </h3>
                  <div className="row cart-buttons">
                    <div className="col-12">
                      <a href="/" className="btn btn-success" style={{
                        backgroundColor: '#28a745',
                        border: 'none',
                        padding: '12px 30px',
                        borderRadius: '25px',
                        fontWeight: 'bold',
                        textTransform: 'capitalize'
                      }}>
                        Continue Shopping
                      </a>
                      {items && (
                        <a href="/account/checkout" className="btn btn-outline-success ms-3" style={{
                          border: '2px solid #28a745',
                          color: '#28a745',
                          padding: '12px 30px',
                          borderRadius: '25px',
                          fontWeight: 'bold',
                          textTransform: 'capitalize'
                        }}>
                          Check Out
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* <!-- Section ends --> */}
    </>
  );
};

export default OrderSuccessPage;

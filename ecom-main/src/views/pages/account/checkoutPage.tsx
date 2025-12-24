import React, { useState } from "react";
import { NextPage } from "next";
import { Input, Label, Form, Row, Col, FormGroup } from "reactstrap";
import { useAuth } from "@/helpers/auth/useAuth";
import { CartContext } from "../../../helpers/cart/cart.context";
import Breadcrumb from "../../../views/Containers/Breadcrumb";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { toast } from "react-toastify";
import { apiService } from "../../../services/api";
import { createCashOrderAPI } from "../../../services/apiService";

interface formType {
  firstName: string;
  lastName: string;
  phone: any;
  country: any;
  email: string;
  state: string;
  address: string;
  city: string;
  pincode: number;
}

const CheckoutPage: NextPage = () => {
  const { isAuthenticated } = useAuth();
  const { cartItems, cartTotal, emptyCart } = React.useContext(CartContext);
  const { selectedCurr } = React.useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;
  const [obj, setObj] = useState<any>({});
  const [payment, setPayment] = useState("stripe");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<formType>();
 
  const router = useRouter();

  const checkhandle = (value: any) => {
    setPayment(value);
  };

  const onSuccess = (data: any, actions: any) => {
    return actions.order.capture().then(() => {
      alert("Order success");
      router.push("/page/order-success");
    });
  };

  const onSubmit = async (data: formType) => {
    if (data !== null) {
      const currentWallet = Number(localStorage.getItem('TW') || 0);
      
      if (currentWallet >= cartTotal) {
        try {
          // Create order via backend API
          const orderData = {
            shippingAddress: {
              street: `${data.address}, ${data.city}`,
              city: data.city,
              phone: data.phone
            }
          };

          // Create order using the backend API
          const orderResponse = await createCashOrderAPI(orderData);
          
          // Deduct amount from wallet
          const newWalletBalance = currentWallet - cartTotal;
          localStorage.setItem('TW', newWalletBalance.toString());
          
          // Save order details
          localStorage.setItem("order-success-items", JSON.stringify(cartItems));
          localStorage.setItem("order-total", cartTotal.toString());
          
          // Save billing details
          const billingDetails = {
            ...data,
            orderDate: new Date().toISOString(),
            orderId: orderResponse._id || 'ORD-' + Date.now()
          };
          localStorage.setItem("billing-details", JSON.stringify(billingDetails));
          
          emptyCart();
          toast.success("Order placed successfully!");
          router.push("/pages/order-success");
        } catch (error: any) {
          toast.error(error.message || "Failed to place order");
        }
      } else {
        toast.error("Insufficient wallet balance!");
      }
    } else {
      console.log(errors);
    }
  };

  const setStateFromInput = (event: any) => {
    obj[event.target.name] = event.target.value;
    setObj(obj);
  };

  const onCancel = (data: any) => {
    toast.error("The payment was cancelled!", data);
  };

  const onError = (err: any) => {
    console.error("Error!", err);
  };
  
  React.useEffect(() => {
    try {
      const personalInfo = JSON.parse(localStorage.getItem('personalInfo') || '{}');
      const addressInfo = JSON.parse(localStorage.getItem('addressInfo') || '{}');
      
      // Pre-fill the form if data exists
      if (personalInfo) {
        // Split the Name into firstName and lastName
        const [firstName = '', lastName = ''] = (personalInfo.Name || '').split(' ');
        
        setValue('firstName', firstName);
        setValue('lastName', lastName);
        setValue('phone', personalInfo.PhoneNo);
        setValue('email', personalInfo.Email);
      }

      if (addressInfo) {
        setValue('address', addressInfo.Address1);
        setValue('country', addressInfo.Country);
        setValue('state', addressInfo.State);
        setValue('city', addressInfo.City);
        setValue('pincode', addressInfo.PostalCode);
      }
    } catch (error) {
      console.error('Error loading saved address data:', error);
    }
  }, [setValue]);



  return (
    <>
      {/* <Breadcrumb title="checkout" parent="home" /> */}
      {/* <!-- section start --> */}
      <section className="section-big-py-space bg-light">
        <div className="custom-container">
          <div className="checkout-page contact-page">
            <div className="checkout-form">
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col lg="6" sm="12" xs="12">
                    <div className="checkout-title">
                      <h3>Billing Details</h3>
                    </div>
                    <div className="theme-form">
                      <Row className="check-out ">
                        <FormGroup className="col-md-6 col-sm-6 col-xs-12">
      <Label>First Name</Label>
      <input 
        type="text" 
        {...register("firstName", { required: true })} 
        className={`${errors.firstName ? "error_border" : ""}`} 
      />
    </FormGroup>

    <FormGroup className="col-md-6 col-sm-6 col-xs-12">
      <Label>Last Name</Label>
      <input 
        type="text" 
        {...register("lastName", { required: true })} 
        className={`${errors.lastName ? "error_border" : ""}`} 
      />
    </FormGroup>

    <FormGroup className="col-md-6 col-sm-6 col-xs-12">
      <Label className="field-label">Phone</Label>
      <input 
        type="text" 
        {...register("phone", { pattern: /\d+/ })} 
        className={`${errors.phone ? "error_border" : ""}`} 
      />
    </FormGroup>

    <FormGroup className="col-md-6 col-sm-6 col-xs-12">
      <Label className="field-label">Email Address</Label>
      <input
        type="text"
        {...register("email", {
          required: true,
          pattern: /^\S+@\S+$/i,
        })}
        className={`${errors.email ? "error_border" : ""}`}
      />
    </FormGroup>

    <FormGroup className="col-md-12 col-sm-12 col-xs-12">
      <Label className="field-label">Country</Label>
      <select {...register("country", { required: true })}>
        <option value="Cameroun">Cameroun</option>
        <option value="India">India</option>
        <option value="South Africa">South Africa</option>
        <option value="United State">United State</option>
        <option value="Australia">Australia</option>
      </select>
    </FormGroup>

    <FormGroup className="col-md-12 col-sm-12 col-xs-12">
      <Label className="field-label">Address</Label>
      <input
        type="text"
        {...register("address", {
          required: true,
          min: 20,
          max: 120,
        })}
        className={`${errors.address ? "error_border" : ""}`}
      />
    </FormGroup>

    <FormGroup className="col-md-12 col-sm-12 col-xs-12">
      <Label className="field-label">Town/City</Label>
      <input 
        type="text" 
        {...register("city", { required: true })}
        className={`${errors.city ? "error_border" : ""}`}
        onChange={setStateFromInput}
      />
    </FormGroup>

    <FormGroup className="col-md-12 col-sm-6 col-xs-12">
      <Label className="field-label">State / County</Label>
      <input 
        type="text" 
        {...register("state", { required: true })}
        className={`${errors.state ? "error_border" : ""}`}
        onChange={setStateFromInput}
      />
    </FormGroup>

    <FormGroup className="col-md-12 col-sm-6 col-xs-12">
      <Label className="field-label">Postal Code</Label>
      <input 
        type="text" 
        {...register("pincode", { pattern: /\d+/ })}
        className={`${errors.pincode ? "error_border" : ""}`}
      />
    </FormGroup>
                       {!isAuthenticated && ( <FormGroup className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                          <Input type="checkbox" name="shipping-option" id="account-option" /> &ensp;
                          <Label htmlFor="account-option">Create An Account?</Label>
                        </FormGroup> )}
                      </Row>
                    </div>
                  </Col>
                  <Col lg="6" sm="12" xs="12">
                    <div className="checkout-details theme-form  section-big-mt-space">
                      {cartItems && cartItems.length > 0 ? (
                        <div className="order-box">
                          <div className="title-box">
                            <div>
                              Product <span>Total</span>
                            </div>
                          </div>
                          <ul className="qty">
                            {cartItems.map((item: any, index: number) => (
                              <li key={index}>
                                {item.title} × {item.qty}{" "}
                                <span>
                                  {symbol}
                                  {item.total * value}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <ul className="sub-total">
                            <li>
                              Subtotal{" "}
                              <span className="count">
                                {symbol}
                                {(cartTotal * value).toFixed(2)}
                              </span>
                            </li>
                            {/* <li>
                              Shipping
                              <div className="shipping">
                                <div className="shopping-option">
                                  <input type="checkbox" name="free-shipping" id="free-shipping" />
                                  <label htmlFor="free-shipping">Free Shipping</label>
                                </div>
                                <div className="shopping-option">
                                  <input type="checkbox" name="local-pickup" id="local-pickup" />
                                  <label htmlFor="local-pickup">Local Pickup</label>
                                </div>
                              </div>
                            </li> */}
                          </ul>
                          <ul className="total">
                            <li>
                              Total{" "}
                              <span className="count">
                                {symbol}
                                {(cartTotal * value).toFixed(2)}
                              </span>
                            </li>
                          </ul>
                        </div>
                      ) : (
                        ""
                      )}
                      <div className="payment-box">
  <div className="upper-box">
    <div className="payment-options">
      <ul>
        <li>
          <div className="wallet-balance">
            <h4 className="text-black">Wallet Balance: {symbol}{(Number(localStorage.getItem('TW') || 0) * value).toFixed(2)}</h4>
          </div>
        </li>
      </ul>
    </div>
  </div>

  {cartTotal !== 0 && (
    <div className="text-right">
      {Number(localStorage.getItem('TW')) >= cartTotal ? (
        <button type="submit" className="btn-normal btn">
          Place Order
        </button>
      ) : (
        <div>
          <button type="button" className="btn-normal btn" disabled>
            Place Order
          </button>
          <p className="text-danger mt-2">
            Wallet balance not enough for transaction
          </p>
        </div>
      )}
    </div>
  )}
</div>
                    </div>
                  </Col>
                </Row>
              </Form>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- section end --> */}
    </>
  );
};

export default CheckoutPage;

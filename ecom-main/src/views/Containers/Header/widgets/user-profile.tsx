import { NextPage } from "next";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Form, FormGroup, Input, Label } from "reactstrap";
import axios from "axios";
import Link from "next/link";
const UserProfile: NextPage = () => {
  const [openAccount, setOpenAccount] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");
  const signout = () => {
    setUser("");
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('username');
    localStorage.clear();
    setOpenAccount(!openAccount);
    setIsLogin(false)
    setTimeout(() => toast.success("Success Fully Signed Out"), 200);
  };

  const loginAuth = async (username: string, password: string) => {
    // console.log(username, password);
    try {
      const url = "http://localhost:4000/api/v1/auth/loginWithYupi"
      const response = await axios.post(url, { username, password });
    //  console.log(response.data.user)
      const { token, Username, Name, TW } = response.data.user;
      const userData = response.data.user

      // Save token to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("username", Username);
      localStorage.setItem("name", Name);
      localStorage.setItem('TW', TW);
      localStorage.setItem('Currency', userData.Currency)
    // Create personal info object
    const personalInfo = {
      Name: userData.Name,
      PhoneNo: userData.PhoneNo,
      Email: userData.Email,
      Gender: userData.Gender,
      DOB: userData.DOB,
    };
    localStorage.setItem("personalInfo", JSON.stringify(personalInfo));

      // Create address info object
      const addressInfo = {
        Address1: userData.Address1,
        Address2: userData.Address2,
        PostalCode: userData.PostalCode,
        Country: userData.Country,
        State: userData.State,
        City: userData.City,
      };
      localStorage.setItem("addressInfo", JSON.stringify(addressInfo));
      //toast.success("Login successful!");

      setIsLogin(true);
      setOpenAccount(!openAccount);
      setTimeout(() => toast.success("Success Fully Login"), 200);
      // Redirect to the checkout page
      // setTimeout(() => router.push(`//account/checkout`), 200);
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        toast.error("Invalid credentials");
      } else {
        toast.error("An error occurred while logging in");
      }
    }
  };
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  });

  return (
    <>
      <li
        className="mobile-user onhover-dropdown"
        style={{ position: "relative" }}
      >
        <a
          href="#"
          onClick={e => {
            e.preventDefault();
            setOpenAccount((prev) => !prev);
          }}
        >
          <i className="icon-user"></i>
        </a>
        {openAccount && (
          <ul
        className="submenu"
        style={{
          position: "absolute",
          top: "100%",
          // right: "0",
          backgroundColor:'#ff7b2d',
          border: "1px solid #ddd",
          borderRadius: "4px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          zIndex: 1000,
          minWidth: "200px",
          width:"100%",
          margin: "20px auto",
          // padding: "10px 0",
          // textAlign: "center",
        }}
          >
              <li>
          <a href={'https://yupiaffiliate.com/'} target="_blank" className="btn accountlink btn-block" >Affiliate Program</a>
        </li>
            <li>
          <Link href={'/account/dashboard'} className="btn accountlink btn-block" >My Account</Link>
        </li>
        <li>
          <Link href={'/'} className="btn accountlink btn-block" onClick={signout} >Logout</Link>
        </li>
          </ul>
        )}
      </li>
      {!isLogin ? (
        <div
          id="myAccount"
          className={`add_to_cart right account-bar ${openAccount ? "open-side" : ""
            }`}
        >
          <a
            href="#"
            className="overlay"
            onClick={() => setOpenAccount(!openAccount)}
          ></a>
          <div className="cart-inner">
            <div className="cart_top">
              <h3>my account</h3>
              <div className="close-cart">
                <a href="#" onClick={() => setOpenAccount(!openAccount)}>
                  <i className="fa fa-times" aria-hidden="true"></i>
                </a>
              </div>
            </div>
            <Form className="userForm">
              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  type="text"
                  disabled={user ? true : false}
                  className="form-control d-inherit"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="review">Password</Label>
                <Input
                  type="password"
                  disabled={user ? true : false}
                  className="form-control d-inherit"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </FormGroup>
              <FormGroup>
                <a
                  href="#"
                  className="btn btn-rounded btn-block"
                  onClick={() => loginAuth(username, password)}
                >
                  Login
                </a>
              </FormGroup>
              <FormGroup>
                <h5 className="forget-class">
                  <a href="/account/forget-password" className="d-block">
                    forget password?
                  </a>
                </h5>
                <h6 className="forget-class">
                  <a href="/account/register" className="d-block">
                    new to store? Signup now
                  </a>
                </h6>
              </FormGroup>
            </Form>
          </div>
        </div>
     ) : (
       <></>
      )}
    </>
  );
};

export default UserProfile;

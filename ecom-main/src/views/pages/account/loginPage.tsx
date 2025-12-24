import { NextPage } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { Col, Input, Label, Row } from "reactstrap";
import axios from "axios";

const Login: NextPage = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginAuth = async (username: string, password: string) => {

    try {
      const url = "http://localhost:4000/api/v1/auth/loginWithYupi"
      const response = await axios.post(url, { username, password });
      // console.log(response.data.user)
      const { token, Username, Name ,TW} = response.data.user;
      const userData = response.data.user
      // Save token to localStorage
      // localStorage.setItem("token", token);
      // localStorage.setItem("username", Username);
      // localStorage.setItem("username", Name);
      console.log('TW', TW)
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
      toast.success("Login successful!");

      // Redirect to the checkout page
      setTimeout(() => router.push(`/`), 200);
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        toast.error("Invalid credentials");
      } else {
        toast.error("An error occurred while logging in");
      }
    }
  };

  return (
    <>
      {/* <Breadcrumb title="login" parent="home" /> */}
      <section className="login-page section-big-py-space bg-light">
        <div className="custom-container">
          <Row className="row">
            <Col xl="6" lg="6" md="8" className=" offset-lg-3 offset-md-2">
              <div className="theme-card">
                {/* <h3 className="text-center">Login</h3> */}
                <form
                  className="theme-form"
                  onSubmit={(e) => {
                    e.preventDefault(); // Prevent default form submission
                    loginAuth(username, password);
                  }}
                >
                  <div className="form-group">
                    <Label htmlFor="email">Username</Label>
                    <Input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="form-control"
                      placeholder="Username"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-control"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-normal">
                    Login
                  </button>
                  <a
                    className="float-end txt-default mt-2"
                    href="/account/forget-password"
                    id="fgpwd"
                  >
                    Forgot your password?
                  </a>
                </form>
                {/* <p className="mt-3">
                  Sign up for a free account at our store. Registration is quick
                  and easy. It allows you to be able to order from our shop. To
                  start shopping click register.
                </p> */}
                {/* <a
                  href="/account/register"
                  className="txt-default pt-3 d-block"
                >
                  Create an Account
                </a> */}
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
};

export default Login;

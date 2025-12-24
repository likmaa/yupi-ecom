import { NextPage } from "next";
import { useEffect, useState } from "react";
import { Col, Container, Row} from "reactstrap";
import { Nav, Tab } from "react-bootstrap";
import { getUserOrdersAPI } from "@/services/apiService";
import { WishlistContext } from "@/helpers/wishlist/wish.context";
import { useContext } from "react";
const Dashboard: NextPage = () => {
  const [personalInfo, setPersonalInfo] = useState<any>(null);
  const [addressInfo, setAddressInfo] = useState<any>(null);
  const [tw, setTw] = useState<any>('0');
  const [activeTab, setActiveTab] = useState<any>("account-info");
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const { wishlistItems, removeFromWish } = useContext(WishlistContext);
  useEffect(() => {
    const storedPersonalInfo = localStorage.getItem("personalInfo");
    const storedAddressInfo = localStorage.getItem("addressInfo");
    const TW = localStorage.getItem('TW')
    setTw(TW);
    if (storedPersonalInfo) {
      setPersonalInfo(JSON.parse(storedPersonalInfo));
    }
    if (storedAddressInfo) {
      setAddressInfo(JSON.parse(storedAddressInfo));
    }
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const userOrders = await getUserOrdersAPI();
      setOrders(userOrders);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoadingOrders(false);
    }
  };

  return (
    <>
      {/* <!-- section start --> */}
      <section className="section-big-py-space bg-light">
      <Container>
        <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
          <Row>
            <Col lg="3">
              <Nav variant="pills" className="flex-column dashboard-left">
                <Nav.Item>
                  <Nav.Link eventKey="account-info">Account Info</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="orders">My Orders</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="wishlist">My Wishlist</Nav.Link>
                </Nav.Item>
                {/* <Nav.Item>
                  <Nav.Link eventKey="my-account">My Account</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="change-password">Change Password</Nav.Link>
                </Nav.Item> */}
              </Nav>
            </Col>

            <Col lg="9">
              <div className="dashboard-right">
                <div className="dashboard">
                  <div className="page-title">
                    <h2>My Dashboard</h2>
                  </div>
                  <Tab.Content>
                    <Tab.Pane eventKey="account-info">
                      <div className="welcome-msg">
                        <p>Hello, <strong>{personalInfo?.Name ?? "User"}</strong></p>                        
                      </div>
                      <div className="box-account box-info">
                        <div className="row">
                          <div className="col-sm-6">
                            <div className="box">
                              <div className="box-title">
                                <h3>Contact Information</h3>
                              </div>
                              <div className="box-content">
                                <h6>{personalInfo?.Name ?? "N/A"}</h6>
                                <h6>{personalInfo?.Email ?? "N/A"}</h6>
                              </div>
                            </div>
                          </div>
                          <div className="col-sm-6">
                            <div className="box">
                              <div className="box-title">
                                <h3>Wallet Balance</h3>
                              </div>
                              <div className="box-content">
                                <h6><strong>Balance:</strong> {tw}</h6>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="box mt-3">
                          <div className="box-title d-flex justify-content-between">
                            <h3>Address Book</h3>
                            {/* <a href="#">Manage Addresses</a> */}
                          </div>
                          <div className="row">
                            <div className="col-sm-6">
                              <h6>Default Billing Address</h6>
                              <address>
                                {addressInfo ? (
                                  <>
                                    {addressInfo.Address1}, {addressInfo.City}, {addressInfo.State}, {addressInfo.Country}
                                    <br />
                                    {addressInfo.PostalCode}
                                  </>
                                ) : (
                                  <>You have not set a default billing address.</>
                                )}
                              </address>
                            </div>
                            <div className="col-sm-6">
                              <h6>Default Shipping Address</h6>
                              <address>
                                {addressInfo ? (
                                  <>
                                    {addressInfo.Address1}, {addressInfo.City}, {addressInfo.State}, {addressInfo.Country}
                                    <br />
                                    {addressInfo.PostalCode}
                                  </>
                                ) : (
                                  <>You have not set a default shipping address.</>
                                )}
                              </address>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tab.Pane>

                    <Tab.Pane eventKey="orders">
                      <div className="box-account box-info">
                        <div className="box-title">
                          <h3>My Orders</h3>
                        </div>
                        <div className="box-content">
                          {loadingOrders ? (
                            <p>Loading orders...</p>
                          ) : orders.length > 0 ? (
                            <div className="table-responsive">
                              <table className="table table-striped">
                                <thead>
                                  <tr>
                                    <th>Order ID</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Total</th>
                                    <th>Payment</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {orders.map((order) => (
                                    <tr key={order._id}>
                                      <td>#{order._id.slice(-8)}</td>
                                      <td>{new Date(order.createdAt || order.orderAt).toLocaleDateString()}</td>
                                      <td>
                                        <span className={`badge ${
                                          order.orderStatus === 'delivered' ? 'bg-success' :
                                          order.orderStatus === 'shipped' ? 'bg-info' :
                                          order.orderStatus === 'processing' ? 'bg-warning' :
                                          'bg-secondary'
                                        }`}>
                                          {order.orderStatus || 'Processing'}
                                        </span>
                                      </td>
                                      <td>₹{order.totalOrderPrice}</td>
                                      <td>
                                        <span className={`badge ${
                                          order.isPaid ? 'bg-success' : 'bg-danger'
                                        }`}>
                                          {order.isPaid ? 'Paid' : 'Pending'}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="text-center py-4">
                              <p>No orders found. Start shopping to see your orders here!</p>
                              <a href="/" className="btn btn-primary">Start Shopping</a>
                            </div>
                          )}
                        </div>
                      </div>
                    </Tab.Pane>

                    <Tab.Pane eventKey="wishlist">
                      <div className="box-account box-info">
                        <div className="box-title">
                          <h3>My Wishlist</h3>
                        </div>
                        <div className="box-content">
                          {wishlistItems && wishlistItems.length > 0 ? (
                            <div className="row">
                              {wishlistItems.map((item: any) => (
                                <div key={item.id} className="col-md-6 col-lg-4 mb-3">
                                  <div className="card h-100">
                                    <img 
                                      src={`${item.images?.[0]?.src || item.images?.[0]}`} 
                                      className="card-img-top" 
                                      alt={item.title}
                                      style={{ height: '200px', objectFit: 'cover' }}
                                    />
                                    <div className="card-body d-flex flex-column">
                                      <h6 className="card-title">{item.title}</h6>
                                      <p className="card-text text-success fw-bold">₹{item.price}</p>
                                      <div className="mt-auto">
                                        <button 
                                          className="btn btn-outline-danger btn-sm me-2"
                                          onClick={() => removeFromWish(item)}
                                        >
                                          Remove
                                        </button>
                                        <a 
                                          href={`/product-details/${item.id}`}
                                          className="btn btn-primary btn-sm"
                                        >
                                          View
                                        </a>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-4">
                              <p>Your wishlist is empty. Add some products to see them here!</p>
                              <a href="/" className="btn btn-primary">Start Shopping</a>
                            </div>
                          )}
                        </div>
                      </div>
                    </Tab.Pane>

                    <Tab.Pane eventKey="my-account">
                      <h5>My Account</h5>
                      <p>General account info or preferences...</p>
                    </Tab.Pane>

                    <Tab.Pane eventKey="change-password">
                      <h5>Change Password</h5>
                      <p>Form to change password here...</p>
                    </Tab.Pane>
                  </Tab.Content>
                </div>
              </div>
            </Col>
          </Row>
        </Tab.Container>
      </Container>
    </section>
      {/* <!-- section end --> */}
    </>
  );
};

export default Dashboard;

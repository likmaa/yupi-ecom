"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Button from "../SharedComponents/Button";
import { useAuth } from "@/context/AuthContext";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userNames, setUserNames] = useState<{ [key: string]: string }>({});
  const [expandedRows, setExpandedRows] = useState<{ [key: string]: boolean }>({});
  const { user } = useAuth();
  const token = user.token;

  const fetchOrders = () => {
    setLoading(true);
    fetch("http://localhost:4000/api/v1/orders/all", {
      headers: { Authorization: token },
    })
      .then(res => res.json())
      .then(data => {
        let ordersArr = [];
        if (Array.isArray(data.orders)) {
          ordersArr = data.orders;
        } else if (data.orders && typeof data.orders === "object") {
          ordersArr = [data.orders];
        }
        setOrders(ordersArr);

        // Fetch usernames for all unique userIds
        const uniqueUserIds = [
          ...new Set(
            ordersArr
              .map((order: any) => order.userId)
              .filter((id: any) => typeof id === "string")
          ),
        ] as string[];
        const userNameMap: { [key: string]: string } = {};

        Promise.all(
          uniqueUserIds.map((userId: string) => {
            return fetch(
              `http://localhost:4000/api/v1/users/${userId}`,
              { headers: { Authorization: token } }
            )
              .then(userRes => userRes.json())
              .then(userData => {
                if (userData?.user.name) {
                  userNameMap[userId] = userData.user.name;
                } else {
                  userNameMap[userId] = userId;
                }
              })
              .catch(() => {
                userNameMap[userId] = userId;
              });
          })
        ).then(() => {
          setUserNames(userNameMap);
        });
      })
      .catch(() => toast.error("Failed to fetch orders"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line
  }, []);

  const handleAction = (order: any) => {
    toast.info(`Action for order ${order._id}`);
    // Implement your action logic here
  };

  const toggleRow = (orderId: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <h2 className="text-xl font-bold mb-4">Orders</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="min-w-full bg-white border border-gray-200 text-sm">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Order ID</th>
              <th className="py-2 px-4 border-b">User</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Payment</th>
              <th className="py-2 px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: any) => (
              <React.Fragment key={order._id}>
                <tr
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleRow(order._id)}
                >
                  <td className="py-2 px-4 border-b">{order._id}</td>
                  <td className="py-2 px-4 border-b">
                    {typeof order.userId === "object"
                      ? order.userId.name
                      : userNames[order.userId] || order.userId || "-"}
                  </td>
                  <td className="py-2 px-4 border-b">{order.orderStatus}</td>
                  <td className="py-2 px-4 border-b">{order.paymentMethod}</td>
                  <td className="py-2 px-4 border-b">
                    <Button
                      text="Action"
                      btnType="button"
                      className="w-fit px-3 bg-blue-500 text-white rounded-md border border-customBlue"
                      onClick={e => {
                        e.stopPropagation();
                        handleAction(order);
                      }}
                    />
                  </td>
                </tr>
                {expandedRows[order._id] && (
                  <tr>
                    <td colSpan={5} className="bg-gray-50 border-b">
                      <div className="p-4">
                        <div>
                          <strong>Paid:</strong> {order.isPaid ? "Yes" : "No"}
                        </div>
                        <div>
                          <strong>Delivered:</strong> {order.isDelivered ? "Yes" : "No"}
                        </div>
                        <div>
                          <strong>Order At:</strong>{" "}
                          {order.orderAt ? new Date(order.orderAt).toLocaleString() : "-"}
                        </div>
                        <div>
                          <strong>Shipping Address:</strong>{" "}
                          {order.shippingAddress
                            ? `${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.phone}`
                            : "-"}
                        </div>
                        <div>
                          <strong>Cart Items:</strong>
                          {order.cartItems && order.cartItems.length > 0 ? (
                            <ul className="list-disc ml-4">
                              {order.cartItems.map((item: any, idx: number) => (
                                <li key={idx}>
                                  Product: {item.productId?.title || item.productId || "-"}, Qty: {item.quantity}, Price: {item.price}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
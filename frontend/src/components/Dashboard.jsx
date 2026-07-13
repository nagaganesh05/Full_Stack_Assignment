import React, { useEffect, useState } from "react";
import api from "../services/api";
import Loading from "./Loading";
import Error from "./Error";

import {
  FaShoppingCart,
  FaMoneyBillWave,
  FaCheckCircle,
  FaCreditCard,
} from "react-icons/fa";

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.order_total || 0),
    0,
  );

  const completedOrders = orders.filter(
    (order) => order.status === "Completed",
  ).length;

  const totalPayments = orders.reduce(
    (sum, order) => sum + order.payments.length,
    0,
  );

  if (loading) return <Loading />;

  if (error) return <Error message={error} />;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold">Dashboard Overview</h2>

      <div className="row g-4">
        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow dashboard-card bg-primary text-white">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Orders</h6>
                <h2>{totalOrders}</h2>
              </div>

              <FaShoppingCart size={45} />
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow dashboard-card bg-success text-white">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Revenue</h6>
                <h2>₹ {totalRevenue.toFixed(2)}</h2>
              </div>

              <FaMoneyBillWave size={45} />
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow dashboard-card bg-warning text-dark">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Completed Orders</h6>
                <h2>{completedOrders}</h2>
              </div>

              <FaCheckCircle size={45} />
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow dashboard-card bg-danger text-white">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Payments</h6>
                <h2>{totalPayments}</h2>
              </div>

              <FaCreditCard size={45} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

import React, { useEffect, useState } from "react";
import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function RevenueChart() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then((res) => setOrders(res.data));
  }, []);

  const data = orders.map((order) => ({
    order: order.order_id,
    revenue: Number(order.order_total),
  }));

  return (
    <div className="card shadow p-3 mt-4">
      <h4>Revenue by Order</h4>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="order" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="revenue" fill="#0d6efd" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;

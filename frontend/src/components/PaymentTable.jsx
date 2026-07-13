import React, { useEffect, useState } from "react";
import api from "../services/api";

function PaymentTable() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = () => {
    api
      .get("/payments")
      .then((res) => setPayments(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-3">Payments</h3>

      <table className="table table-striped table-bordered shadow">
        <thead className="table-primary">
          <tr>
            <th>Payment ID</th>
            <th>Order ID</th>
            <th>Payment Type</th>
            <th>Amount Due</th>
            <th>Tips</th>
            <th>Discount</th>
            <th>Total Paid</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr key={payment.payment_id}>
              <td>{payment.payment_id}</td>

              <td>{payment.order_id}</td>

              <td>{payment.payment_type}</td>

              <td>₹ {payment.amount_due}</td>

              <td>₹ {payment.tips}</td>

              <td>₹ {payment.discount}</td>

              <td>₹ {payment.total_paid}</td>

              <td>
                <span
                  className={`badge ${
                    payment.payment_status === "Completed"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {payment.payment_status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentTable;

import React from "react";

function OrderDetailsModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div
      className="modal fade show"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.5)",
      }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Order #{order.order_id}</h5>

            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Date:</strong> {order.order_date}
              </div>

              <div className="col-md-6">
                <strong>Status:</strong> {order.status}
              </div>
            </div>

            <hr />

            <h5>Items</h5>

            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Item</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {order.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.item_name}</td>

                    <td>{item.size || "-"}</td>

                    <td>₹ {item.price}</td>

                    <td>{item.qty}</td>

                    <td>₹ {item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <hr />

            <h5>Payments</h5>

            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Payment ID</th>
                  <th>Type</th>
                  <th>Paid</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {order.payments.length > 0 ? (
                  order.payments.map((payment) => (
                    <tr key={payment.payment_id}>
                      <td>{payment.payment_id}</td>

                      <td>{payment.payment_type}</td>

                      <td>₹ {payment.total_paid}</td>

                      <td>{payment.payment_status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No Payments Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <hr />

            <h4 className="text-end">
              Grand Total :
              <span className="text-success ms-2">
                ₹ {order.order_total.toFixed(2)}
              </span>
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsModal;

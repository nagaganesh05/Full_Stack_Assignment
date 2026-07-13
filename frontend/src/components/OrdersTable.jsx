import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import OrderDetailsModal from "./OrderDetailsModal";
import Loading from "./Loading";
import Error from "./Error";

const ITEMS_PER_PAGE = 5;

function OrdersTable() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const getBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-success";
      case "Refunded":
        return "bg-warning text-dark";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  const filteredOrders = useMemo(() => {
    const searchText = search.toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        order.order_id.toString().includes(searchText) ||
        order.order_date.toLowerCase().includes(searchText) ||
        order.status.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  if (loading) return <Loading />;

  if (error) return <Error message={error} />;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Orders</h3>

        <div className="d-flex gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search Order ID / Date / Status"
            value={search}
            onChange={(e) => {
              setCurrentPage(1);
              setSearch(e.target.value);
            }}
          />

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => {
              setCurrentPage(1);
              setStatusFilter(e.target.value);
            }}
          >
            <option value="All">All</option>
            <option value="Completed">Completed</option>
            <option value="Refunded">Refunded</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <table className="table table-hover table-bordered shadow">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Order ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th>Items</th>
            <th>Payments</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginatedOrders.length > 0 ? (
            paginatedOrders.map((order, index) => (
              <tr key={order.order_id}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>

                <td>{order.order_id}</td>

                <td>{order.order_date}</td>

                <td>
                  <span className={`badge ${getBadge(order.status)}`}>
                    {order.status}
                  </span>
                </td>

                <td>₹ {Number(order.order_total).toFixed(2)}</td>

                <td>{order.items.length}</td>

                <td>{order.payments.length}</td>

                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <i className="bi bi-eye"></i> View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center py-4">
                No Orders Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="d-flex justify-content-center align-items-center mt-3">
        <button
          className="btn btn-outline-primary me-3"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => page - 1)}
        >
          Previous
        </button>

        <span className="fw-bold">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          className="btn btn-outline-primary ms-3"
          disabled={currentPage >= totalPages || filteredOrders.length === 0}
          onClick={() => setCurrentPage((page) => page + 1)}
        >
          Next
        </button>
      </div>

      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

export default OrdersTable;

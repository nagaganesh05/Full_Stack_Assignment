from flask import Blueprint, jsonify
from db import get_connection

orders_bp = Blueprint("orders", __name__)

@orders_bp.route("/orders", methods=["GET"])
def get_orders():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT DISTINCT
            order_id,
            order_date,
            order_status
        FROM order_history
        ORDER BY order_id
    """)

    orders = cursor.fetchall()
    response = []

    for order in orders:

        cursor.execute("""
            SELECT
                oh.item_id,
                i.item_name,
                oh.size,
                oh.price,
                oh.qty,
                oh.total
            FROM order_history oh
            JOIN items i
                ON oh.item_id = i.item_id
            WHERE oh.order_id=%s
        """, (order["order_id"],))

        items = cursor.fetchall()

        cursor.execute("""
            SELECT
                IFNULL(SUM(total),0) AS order_total
            FROM order_history
            WHERE order_id=%s
        """, (order["order_id"],))

        total = cursor.fetchone()

        cursor.execute("""
            SELECT
                payment_id,
                amount_due,
                tips,
                discount,
                total_paid,
                payment_type,
                payment_status
            FROM payments
            WHERE order_id=%s
        """, (order["order_id"],))

        payments = cursor.fetchall()

        response.append({
            "order_id": order["order_id"],
            "order_date": str(order["order_date"]),
            "status": order["order_status"],
            "order_total": float(total["order_total"]),
            "items": items,
            "payments": payments
        })

    cursor.close()
    conn.close()

    return jsonify(response)
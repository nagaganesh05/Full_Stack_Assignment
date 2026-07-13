from flask import Blueprint, jsonify
from db import get_connection

order_details_bp = Blueprint("order_details", __name__)

@order_details_bp.route("/orders/<int:order_id>", methods=["GET"])
def get_order(order_id):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    # Order Information
    cursor.execute("""
        SELECT
            order_id,
            order_date,
            order_status,
            SUM(total) AS order_total
        FROM order_history
        WHERE order_id=%s
        GROUP BY order_id,order_date,order_status
    """,(order_id,))

    order = cursor.fetchone()

    if not order:
        cursor.close()
        conn.close()
        return jsonify({"message":"Order not found"}),404

    # Items

    cursor.execute("""
        SELECT

        i.item_name,
        oh.size,
        oh.price,
        oh.qty,
        oh.total

        FROM order_history oh

        JOIN items i

        ON oh.item_id=i.item_id

        WHERE oh.order_id=%s

    """,(order_id,))

    items=cursor.fetchall()

    # Payments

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

    """,(order_id,))

    payments=cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify({

        "order_id":order["order_id"],
        "order_date":str(order["order_date"]),
        "status":order["order_status"],
        "order_total":float(order["order_total"]),
        "items":items,
        "payments":payments

    })
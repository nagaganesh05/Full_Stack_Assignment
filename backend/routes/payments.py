from flask import Blueprint, jsonify
from db import get_connection

payments_bp = Blueprint("payments", __name__)

@payments_bp.route("/payments", methods=["GET"])
def payments():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM payments
    """)

    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(result)
from flask import Blueprint, jsonify
from db import get_connection

menu_bp = Blueprint("menu", __name__)

@menu_bp.route("/menu", methods=["GET"])
def menu():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
        i.item_id,
        i.item_name,
        c.category_name,
        m.menu_name,
        i.size,
        i.price
        FROM items i
        JOIN categories c
        ON i.category_id=c.category_id
        JOIN menus m
        ON i.menu_id=m.menu_id
    """)

    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(result)
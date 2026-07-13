from flask import Flask
from flask_cors import CORS

from routes.orders import orders_bp
from routes.menu import menu_bp
from routes.payments import payments_bp

from routes.order_details import order_details_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(orders_bp, url_prefix="/api")
app.register_blueprint(menu_bp, url_prefix="/api")
app.register_blueprint(payments_bp, url_prefix="/api")
app.register_blueprint(order_details_bp, url_prefix="/api")


@app.route("/")
def home():
    return {"message":"Restaurant API Running"}


if __name__=="__main__":
    app.run(debug=True)
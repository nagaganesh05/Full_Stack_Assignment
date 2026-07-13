DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS order_history;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS menus;

CREATE TABLE menus (
    menu_id INT PRIMARY KEY,
    menu_name VARCHAR(100) NOT NULL
);

CREATE TABLE categories (
    category_id INT PRIMARY KEY,
    category_name VARCHAR(100),
    menu_id INT,
    FOREIGN KEY(menu_id) REFERENCES menus(menu_id)
);

CREATE TABLE items (
    item_id INT PRIMARY KEY,
    item_name VARCHAR(100),
    category_id INT,
    menu_id INT,
    size VARCHAR(100),
    price VARCHAR(100),
    FOREIGN KEY(category_id) REFERENCES categories(category_id),
    FOREIGN KEY(menu_id) REFERENCES menus(menu_id)
);

CREATE TABLE order_history (
    id INT PRIMARY KEY,
    order_date DATE,
    order_id INT,
    item_id INT,
    size VARCHAR(20),
    price DECIMAL(10,4),
    qty INT,
    order_status VARCHAR(30),
    total DECIMAL(10,4),
    FOREIGN KEY(item_id) REFERENCES items(item_id)
);

CREATE TABLE payments (
    id INT PRIMARY KEY,
    payment_date DATE,
    payment_id INT,
    order_id INT,
    amount_due DECIMAL(10,4),
    tips DECIMAL(10,2),
    discount DECIMAL(10,2),
    total_paid DECIMAL(10,4),
    payment_type VARCHAR(20),
    payment_status VARCHAR(30)
);
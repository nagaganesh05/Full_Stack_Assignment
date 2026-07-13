# Restaurant Order Management System

## Project Overview

This project is a Full Stack Restaurant Order Management System built as part of the Fullstack Developer Assessment.

It allows users to:

- View restaurant menu
- View all orders
- View complete order details
- View payment details
- Search orders
- Filter orders
- Paginate records
- View dashboard statistics

---

## Tech Stack

Frontend

- React
- React Router
- Axios
- Bootstrap
- React Icons
- Recharts

Backend

- Python
- Flask
- Flask-CORS
- mysql-connector-python

Database

- MySQL

---

## Project Structure

restaurant_order_system/

backend/

frontend/

README.md

---

## Backend Setup

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

python app.py
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Database Setup

```sql
CREATE DATABASE restaurant_db;

USE restaurant_db;

SOURCE schema.sql;

SOURCE seed_data.sql;
```

---

## API Endpoints

### Orders

GET

```
/api/orders
```

### Single Order

GET

```
/api/orders/{id}
```

### Payments

GET

```
/api/payments
```

### Menu

GET

```
/api/menu
```

---

## Features

- Dashboard
- Revenue Summary
- Orders Table
- Payment Table
- Menu
- Search
- Status Filter
- Pagination
- Order Details Modal
- Loading Spinner
- Error Handling

---

## Future Improvements

- Authentication
- Export to Excel
- Print Invoice
- Role-based Access
- Unit Tests
# Full_Stack_Assignment

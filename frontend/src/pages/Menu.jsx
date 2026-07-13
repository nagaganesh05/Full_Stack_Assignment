import React, { useEffect, useState } from "react";
import api from "../services/api";

function Menu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    api
      .get("/menu")
      .then((res) => setMenu(res.data))
      .catch(console.log);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Restaurant Menu</h2>

      <table className="table table-bordered shadow">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Menu</th>
            <th>Size</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {menu.map((item) => (
            <tr key={item.item_id}>
              <td>{item.item_id}</td>

              <td>{item.item_name}</td>

              <td>{item.category_name}</td>

              <td>{item.menu_name}</td>

              <td>{item.size}</td>

              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Menu;

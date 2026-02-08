import { useEffect, useState } from "react";
import axios from "axios";

export default function ItemList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/items").then((res) => {
      setItems(res.data);
    });
  }, []);

  const addToCart = async (id) => {
    await axios.post(
      "http://localhost:5000/carts",
      { itemId: id },
      {
        headers: { Authorization: localStorage.getItem("token") }
      }
    );
    alert("Added to cart!");
  };

  const checkout = async () => {
    await axios.post(
      "http://localhost:5000/orders",
      {},
      {
        headers: { Authorization: localStorage.getItem("token") }
      }
    );
    alert("Order placed!");
  };

  return (
    <div className="p-6">
      <button
        onClick={checkout}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
      >
        Checkout
      </button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="bg-white p-4 shadow rounded"
          >
            <h3 className="font-bold">{item.name}</h3>
            <p>${item.price}</p>
            <button
              onClick={() => addToCart(item._id)}
              className="mt-2 bg-blue-500 text-white px-2 py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

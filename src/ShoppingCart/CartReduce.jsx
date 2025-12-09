import React, { useReducer, useState } from "react";

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return [...state, action.payload];

    case "REMOVE_ITEM":
      return state.filter(item => item.id !== action.id);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

export default function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  // Generate unique ID for each item
  const generateId = () => Math.floor(Math.random() * 100000);

  const handleAdd = () => {
    if (!itemName || !itemPrice) return;
    const newItem = {
      id: generateId(),
      name: itemName,
      price: parseFloat(itemPrice),
    };
    dispatch({ type: "ADD_ITEM", payload: newItem });
    setItemName("");
    setItemPrice("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      {/* Add Item */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={e => setItemName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={itemPrice}
          onChange={e => setItemPrice(e.target.value)}
        />
        <button onClick={handleAdd}>Add Item</button>
      </div>

      {/* Cart Items */}
      <h2>Cart Items:</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      <ul>
        {cart.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price.toFixed(2)}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {/* Clear Cart */}
      {cart.length > 0 && (
        <button
          style={{ marginTop: "20px" }}
          onClick={() => dispatch({ type: "CLEAR_CART" })}
        >
          Clear Cart
        </button>
      )}
    </div>
  );
}

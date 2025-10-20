import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  deleteFromCart,
} from "../../redux/actions/cart-actions";

const CartItems = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.carts);

  const handleIncrement = (product) => {
    console.log("Incrementing product:", product);
    dispatch(increaseQuantity(product));
  };

  const handleDecrement = (product) => {
    console.log("Decrementing product:", product);
    dispatch(decreaseQuantity(product));
  };

  const handleRemove = (product) => {
    dispatch(deleteFromCart(product));
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-5">
        <h5>Your cart is empty</h5>
        <p>Add some items to get started!</p>
      </div>
    );
  }

  return (
    <div>
      {cartItems.map((item) => (
        <div
          key={item.id}
          className="row align-items-center py-3 border-bottom"
        >
          <div className="col-md-4">
            <img
              src={item.images?.[0] || item.images}
              className="img-fluid"
              alt={item.title}
              style={{ maxHeight: "150px", objectFit: "cover" }}
            />
          </div>
          <div className="col-md-5">
            <h6>{item.title}</h6>
            <p className="text-muted mb-1">{item.description}</p>
            <span className="badge badge-secondary">{item.category?.name}</span>
            <h5 className="mt-2">${item.price}</h5>
          </div>
          <div className="col-md-3">
            <div className="d-flex align-items-center justify-content-center">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleDecrement(item)}
              >
                -
              </button>
              <span className="mx-3 fw-bold">{item.quantity}</span>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleIncrement(item)}
              >
                +
              </button>
            </div>
            <div className="text-center mt-2">
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleRemove(item)}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartItems;

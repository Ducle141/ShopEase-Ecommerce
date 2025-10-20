import React from "react";
import { useSelector } from "react-redux";

const CartSummary = () => {
  const cartItems = useSelector((state) => state.carts);

  // Calculate totals directly in render (alternative to useMemo)
  const calculateTotals = () => {
    return cartItems.reduce(
      (totals, item) => {
        const itemTotal = item.price * item.quantity;
        totals.itemsCost += itemTotal;
        totals.totalQuantity += item.quantity;
        return totals;
      },
      { itemsCost: 0, totalQuantity: 0 }
    );
  };

  const { itemsCost } = calculateTotals();
  const shipping = itemsCost > 0 ? 51.0 : 0; // Free shipping if no items
  const totalCost = itemsCost + shipping;

  return (
    <div className="card h-100">
      <div className="card-header bg-light">
        <h3 className="text-center mb-0">Summary</h3>
      </div>
      <div className="card-body">
        <div className="summary-item d-flex justify-content-between py-3 border-bottom">
          <span className="h5">Cost of Items:</span>
          <span className="h5 text-muted">${itemsCost.toFixed(2)}</span>
        </div>
        <div className="summary-item d-flex justify-content-between py-3 border-bottom">
          <span className="h5">Shipping:</span>
          <span className="h5 text-muted">${shipping.toFixed(2)}</span>
        </div>
        <div className="summary-item d-flex justify-content-between py-4">
          <span className="h4 font-weight-bold">Total:</span>
          <span className="h4 font-weight-bold text-success">
            ${totalCost.toFixed(2)}
          </span>
        </div>
        <button className="btn btn-primary btn-lg btn-block mt-4 py-3">
          <h5 className="mb-0">Pay</h5>
        </button>
      </div>
    </div>
  );
};

export default CartSummary;

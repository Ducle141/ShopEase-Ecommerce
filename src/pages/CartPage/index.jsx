import CartItems from "../../components/CartItems";
import CartSummary from "../../components/CartSummary";
import Navbar from "../../components/Navbar";
import { useSelector } from "react-redux";

const CartPage = () => {
  const cartItems = useSelector((state) => state.carts);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          {/* Left side - 2/3 width for CartItems */}
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h4>Items ({totalItems})</h4>
              </div>
              <div className="card-body">
                <CartItems />
              </div>
            </div>

            {/* Checkout button below items */}
            <div className="text-center mt-3">
              <button className="btn btn-primary btn-lg px-5">Checkout</button>
            </div>
          </div>

          {/* Right side - 1/3 width for CartSummary */}
          <div className="col-md-4">
            <CartSummary />
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
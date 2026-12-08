import { useCart } from "react-use-cart";
import styles from "./cart.module.css";

import { SiAdguard } from "react-icons/si";
import { NavLink } from "react-router-dom";

export default function CartDetails() {
  const {
    items,
    updateItemQuantity,
    removeItem,
    totalItems,
    cartTotal,
    totalUniqueItems,
    isEmpty,
    emptyCart,
  } = useCart();

  return (
    <div className={styles.cartWrapper}>
      <div className="container">
        <div className="row g-4">
          {isEmpty ? (
            /* Empty Cart Section */
            <div
              className="d-flex flex-column justify-content-center align-items-center text-center py-5"
              style={{ minHeight: "50vh" }}
            >
              <h2 className="fw-bold mb-3">Your Cart Is Empty</h2>

              <img
                src="/assets/images/cart.png"
                alt="Empty Cart"
                style={{
                  width: "100%",
                  maxWidth: "320px",
                  height: "280px",
                  objectFit: "contain",
                  marginBottom: "20px",
                }}
              />

              <p className="text-muted mb-4">
                Looks like you haven't added anything to your cart yet.
              </p>

              <NavLink to="/products" className="btn btn-primary btn-lg px-4">
                Back To Products Page
              </NavLink>
            </div>
          ) : (
            <>
              <div className="col-lg-8">
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                  <h4 className="mb-0">Shopping Cart</h4>

                  <span className="text-muted">{totalUniqueItems} items</span>

                  <button className="btn btn-dark" onClick={() => emptyCart()}>
                    Reset Cart
                  </button>
                </div>

                <div className="d-flex flex-column gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`${styles.productCard} p-3 shadow-sm`}
                    >
                      <div className="row align-items-center g-3">
                        <div className="col-4 col-md-2">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className={styles.productImage}
                          />
                        </div>

                        <div className="col-8 col-md-3">
                          <h6 className="mb-1">{item.name}</h6>

                          <p className="text-muted mb-0">{item.type}</p>

                          <span className={styles.discountBadge}>
                            {item.discount_percentage} % OFF
                          </span>
                        </div>

                        <div className="col-12 col-md-7">
                          <div className="d-flex align-items-center justify-content-between gap-2">
                            <span className="fw-bold text-nowrap">
                              {item.price}$
                            </span>

                            <div className="d-flex align-items-center gap-1">
                              <button
                                onClick={() =>
                                  item.quantity > 1
                                    ? updateItemQuantity(
                                        item.id,
                                        item.quantity - 1,
                                      )
                                    : removeItem(item.id)
                                }
                                className={styles.quantityBtn}
                              >
                                -
                              </button>

                              <input
                                type="number"
                                className={styles.quantityInput}
                                value={item.quantity}
                                min={1}
                                readOnly
                              />

                              <button
                                onClick={() =>
                                  updateItemQuantity(item.id, item.quantity + 1)
                                }
                                className={styles.quantityBtn}
                              >
                                +
                              </button>
                            </div>

                            <span className="fw-bold text-nowrap">
                              {item.price * item.quantity}$
                            </span>

                            <i
                              role="button"
                              onClick={() => removeItem(item.id)}
                              className={`fa-solid fa-trash-can ${styles.removeBtn}`}
                            ></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Section */}
              <div className="col-lg-4">
                <div className={`${styles.summaryCard} p-4 shadow-sm`}>
                  <h5 className="mb-4">Reservation Summary</h5>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Subtotal</span>

                    <span>{cartTotal}$</span>
                  </div>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Total Items</span>

                    <span>{totalItems}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Discount</span>

                    <span className="text-success">10%</span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold">Total</span>

                    <span className="fw-bold">{(cartTotal * 10) / 100}$</span>
                  </div>

                  {/* Promo Code */}
                  <div className="mb-4">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Promo code"
                      />

                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    className={`btn btn-primary w-100 mb-3 ${styles.checkoutBtn}`}
                  >
                    Proceed to Checkout
                  </button>

                  {/* Continue Shopping */}
                  <NavLink
                    to="/products"
                    className="btn btn-primary w-100 mb-3"
                  >
                    Continue Shopping
                  </NavLink>

                  {/* Secure Checkout */}
                  <div className="d-flex justify-content-center align-items-center gap-2">
                    <SiAdguard
                      style={{
                        color: "green",
                        fontSize: "20px",
                      }}
                    />

                    <small className="text-muted">Secure checkout</small>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

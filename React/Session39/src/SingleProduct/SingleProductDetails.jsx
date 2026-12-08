import { useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import { dataContext } from "../Store/AllData";
import { useCart } from "react-use-cart";

export default function SingleProductDetails() {
  const { id } = useParams();
  const data = useContext(dataContext);
  const item = data[id - 1];
  const { addItem } = useCart();
  console.log(item);

  if (!item) {
    return <p className="text-center py-5">Loading...</p>;
  }
  return (
    <div className="single-property section">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="main-image">
              <img src={item.images?.[0]} alt={item.name} />
            </div>
            <div className="main-content">
              <div className="d-flex justify-content-between align-items-center my-4 ">
                <span className="category">{item.type}</span>
                <span className="purpose">{item.purpose}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center my-4 ">
                <h4>{item.address}</h4>
                <h6 style={{ fontSize: " 20px", color: "#f35525" }}>
                  {item.price} $
                </h6>
              </div>

              <p>{item.description}</p>
            </div>
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button
                    className="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    Best useful links ?
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  aria-labelledby="headingOne"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Dolor <strong>almesit amet</strong>, consectetur adipiscing
                    elit, sed doesn't eiusmod tempor kinfolk tonx seitan
                    crucifix 3 wolf moon bicycle rights keffiyeh snackwave wolf
                    same vice, chillwave vexillologist incididunt ut labore
                    consectetur <code>adipiscing</code> elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    How does this work ?
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingTwo"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Dolor <strong>almesit amet</strong>, consectetur adipiscing
                    elit, sed doesn't eiusmod tempor kinfolk tonx seitan
                    crucifix 3 wolf moon bicycle rights keffiyeh snackwave wolf
                    same vice, chillwave vexillologist incididunt ut labore
                    consectetur <code>adipiscing</code> elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseThree"
                  >
                    Why is {item.property_category} the best ?
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingThree"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Dolor <strong>almesit amet</strong>, consectetur adipiscing
                    elit, sed doesn't eiusmod tempor kinfolk tonx seitan
                    crucifix 3 wolf moon bicycle rights keffiyeh snackwave wolf
                    same vice, chillwave vexillologist incididunt ut labore
                    consectetur <code>adipiscing</code> elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="info-table">
              <ul>
                <li>
                  <img
                    src="/assets/images/info-icon-01.png"
                    alt=""
                    style={{ maxWidth: 52 }}
                  />
                  <h4>
                    {item.area_sqm} m2
                    <br />
                    <span>Total Flat Space</span>
                  </h4>
                </li>
                <li>
                  <img
                    src="/assets/images/info-icon-02.png"
                    alt=""
                    style={{ maxWidth: 52 }}
                  />
                  <h4>
                    Contract
                    <br />
                    <span>Contract Ready</span>
                  </h4>
                </li>
                <li>
                  <img
                    src="/assets/images/info-icon-03.png"
                    alt=""
                    style={{ maxWidth: 52 }}
                  />
                  <h4>
                    Payment
                    <br />
                    <span>Payment Process</span>
                  </h4>
                </li>
                <li>
                  <img
                    src="/assets/images/info-icon-04.png"
                    alt=""
                    style={{ maxWidth: 52 }}
                  />
                  <h4>
                    Safety
                    <br />
                    <span>24/7 Under Control</span>
                  </h4>
                </li>
              </ul>
              <div className="mt-3">
                <NavLink
                  to="/products"
                  className="btn btn-dark form-control mb-3 "
                >
                  Continue Shopping
                </NavLink>
                <button
                  onClick={() => addItem(item)}
                  className={`btn btn-dark form-control`}
                >
                  Add To Cart
                </button>
              </div>
            </div>
            <div
              className="row mt-4  my-row"
              style={{
                backgroundColor: "#ffffff",
              }}
            >
              <div className="card mt-4 shadow-lg border-0 col-12  ">
                <div className="card-body">
                  <h4 className="card-title mb-3">Contact Agent</h4>

                  <h6 className="mb-1">{item.agent.name}</h6>

                  <p className="mb-2">
                    <span className="text-muted">Phone: </span>
                    <a
                      href={`tel:${item.agent.phone.replaceAll(" ", "")}`}
                      className="text-decoration-none"
                    >
                      {item.agent.phone}
                    </a>
                  </p>

                  <p className="mb-3">
                    <span className="text-muted">Email: </span>
                    <a
                      href={`mailto:${item.agent.email}`}
                      className="text-decoration-none"
                    >
                      {item.agent.email}
                    </a>
                  </p>

                  <a
                    href={`tel:${item.agent.phone.replaceAll(" ", "")}`}
                    className="btn btn-dark w-100"
                  >
                    Call Agent
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

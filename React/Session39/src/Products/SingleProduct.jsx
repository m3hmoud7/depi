import { NavLink } from "react-router-dom";
import { useCart } from "react-use-cart";

export default function SingleProduct({ item }) {
  const { addItem } = useCart();
  return (
    <div
      key={item.id}
      className="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv"
    >
      <div className="item">
        <a href="property-details.html">
          <img src={item.images[0]} alt={item.name} />
        </a>
        <div className="d-flex justify-content-between align-items-center  ">
          <span className="category">{item.type}</span>
          <span className="purpose">{item.purpose}</span>
        </div>

        <h4>
          <a href="property-details.html">{item.address}</a>
        </h4>
        <h6>{item.price} $</h6>
        <ul>
          <li>
            Bedrooms: <span>{item.bedrooms}</span>
          </li>
          <li>
            Bathrooms: <span>{item.bathrooms}</span>
          </li>
          <li>
            Area: <span>{item.area_sqm} m2</span>
          </li>
          <li>
            Floors: <span>{item.floors}</span>
          </li>
          <li>
            Parking: <span>{item.parking_spaces}</span>
          </li>
        </ul>

        <div className="main-button">
          <button onClick={() => addItem(item)}>Add To Cart</button>

          <NavLink to={`/singleProductPage/${item.id}`}>Details</NavLink>
        </div>
      </div>
    </div>
  );
}

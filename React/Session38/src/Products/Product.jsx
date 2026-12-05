import SingleProduct from "./SingleProduct";
import { useContext, useState } from "react";
import { dataContext } from "../Store/AllData";
export default function Product() {
  const [search, setSearch] = useState("Show All");
  const data = useContext(dataContext);

  const getValue = (event) => {
    setSearch(event.target.innerHTML);
  };
  return (
    <div className="section properties">
      <div className="container">
        <ul className="properties-filter">
          <li>
            <button onClick={getValue} href="#!" data-filter="*">
              Show All
            </button>
          </li>
          <li>
            <button onClick={getValue} href="#!" data-filter=".adv">
              Villa
            </button>
          </li>
          <li>
            <button onClick={getValue} href="#!" data-filter=".str">
              Hotel Apartment
            </button>
          </li>
          <li>
            <button onClick={getValue} href="#!" data-filter=".rac">
              Apartment
            </button>
          </li>
        </ul>
        <div className="row properties-box">
          {data.map((item) => {
            return search === "Show All" ? (
              <SingleProduct item={item} />
            ) : item.property_category.toLowerCase() == search.toLowerCase() ? (
              <SingleProduct item={item} />
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

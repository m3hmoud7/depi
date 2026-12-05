import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  // Menu Toggle State
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                {/* ***** Logo Start ***** */}
                <NavLink to="/" className="logo">
                  <h1>Villa</h1>
                </NavLink>
                {/* ***** Logo End ***** */}

                {/* ***** Menu Start ***** */}
                <ul className={`nav ${menuOpen ? "active" : ""}`}>
                  <li>
                    <NavLink to="/">Home</NavLink>
                  </li>
                  <li>
                    <NavLink to="/properties">Properties</NavLink>
                  </li>
                  <li>
                    <NavLink to="/propertyDetails">Property Details</NavLink>
                  </li>
                  <li>
                    <NavLink to="/contact">Contact Us</NavLink>
                  </li>
                  <li>
                    <NavLink to="/products">Products</NavLink>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa fa-calendar" /> Schedule a visit
                    </a>
                  </li>
                </ul>

                {/* ***** Menu Trigger Start ***** */}
                <a
                  className={`menu-trigger ${menuOpen ? "active" : ""}`}
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <span>Menu</span>
                </a>
                {/* ***** Menu Trigger End ***** */}

                {/* ***** Menu End ***** */}
              </nav>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

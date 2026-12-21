import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

 
function Navbar() {
  const { pathname } = useLocation();

  useEffect(() => {
    const menu = document.getElementById("navbarSupportedContent");
    if (menu && menu.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
  }, [pathname]);

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <Link className="navbar-brand" to="/" onClick={()=>scrollTo(0,0)}>
          <img
            src="/media/images/logo.svg"
            className="navbar-logo"
            alt="Logo"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex" role="search">
            <ul className="navbar-nav mb-lg-0">
              <li className="nav-item">
                <Link to="/signup" className="nav-link active" aria-current="page" href="#">
                  Signup
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link active" href="#">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/product" className="nav-link active" href="#">
                  Product
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/pricing" className="nav-link active" href="#">
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/support" className="nav-link active" href="#">
                  Support
                </Link>
              </li>
            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
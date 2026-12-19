import React from "react";
import { Link } from "react-router-dom";
function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12 col-md-6 p-3 p-md-5 mt-md-5 order-2 order-md-1">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
          
            <Link style={{ textDecoration:"none" }} to="/about">Learn More  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></Link>
          </div>
        </div>
        <div className="col-12 col-md-6 order-1 order-md-2">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
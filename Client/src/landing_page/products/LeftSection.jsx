import React from "react";
import { Link } from "react-router-dom";
function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12 col-md-6">
          <img src={imageURL} />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5 mt-md-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <Link to="/signup"  onClick={() => window.scrollTo(0, 0)} style={{ textDecoration:"none" }}>Try Demo  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></Link>
            {/* <a href={tryDemo} style={{ textDecoration:"none" }}>Try Demo  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a> */}
            <Link to="/about"  onClick={() => window.scrollTo(0, 0)} className="link-gap" style={{ textDecoration:"none" }}>
              Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            {/* <a href={learnMore} className="link-gap" style={{ textDecoration:"none" }}>
              Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a> */}
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="/media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="/media/images/appstoreBadge.svg"
                className="badge-gap"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
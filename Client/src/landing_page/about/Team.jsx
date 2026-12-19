import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted about-text"
      >
        <div className="col-12 col-md-6 p-3 text-center">
          <img
            src="/media/images/nithinKamath.jpg"
            className="team-img"
          />
          <h4 className="mt-3 mt-md-5">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-12 col-md-6 p-3">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <Link to="/" className="text-decoration-none" href="">Homepage</Link> / <a className="text-decoration-none" href="">TradingQnA</a> /{" "}
            <a className="text-decoration-none" href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;

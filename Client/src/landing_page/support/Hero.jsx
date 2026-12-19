import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-3 p-md-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a style={{textDecoration:"none"}} href="">Track Tickets</a>
      </div>
      <div className="row p-3 p-md-5 m-md-3">
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input placeholder="Eg. how do I activate F&O" />
          <br />
          <a className="support-link" style={{textDecoration:"none"}}  href="">Track account opening</a>
          <a className="support-link" style={{textDecoration:"none"}}  href="">Track segment activation</a>
          <a className="support-link" style={{textDecoration:"none"}}  href="">Intraday margins</a>
          <a className="support-link" style={{textDecoration:"none"}}  href="">Kite user manual</a>
        </div>
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <a style={{textDecoration:"none"}}  href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a style={{textDecoration:"none"}}  href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-3 p-md-5 mt-3 mt-md-5 mb-3 mb-md-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
          </h4>
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Online Account Opening
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Offline Account Opening
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Company, Partnership and HUF Account
          </Link>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Opening
          </a>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            NRI Account Opening
          </Link>
          <br />
          <Link to="/pricing" onClick={() => scrollTo(0,0)} style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Charges at Zerodha
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Zerodha IDFC FIRST Bank 3-in-1 Account
          </Link>
          <br />
          <Link to="/login" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Getting Started
          </Link>
          <br />
        </div>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Your Zerodha Account
          </h4>
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Login Credentials
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Account Modification and segment addition
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            DP ID and bank details
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Your Profile
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Transfer and Conversion of shares
          </Link>
          <br />
          
        </div>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Your Zerodha Account
          </h4>
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Margin/leverage, Product and Order types
          </Link>
          <br />
          <Link to="/signup"  style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Kite Web and Mobile
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Trading FAQs
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Corporate Actions
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Sentinel
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Kite API
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Pi and other platform
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Stock reports+
          </Link>
          
        </div>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Funds
          </h4>
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Adding Funds
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Fund Withdrawal
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            eMandates
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
         Adding Bank Accounts          </Link>
          <br />
          
          
        </div>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Console
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Reports
          </a>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Ledger
          </a>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Portfolio
          </a>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            60 day challenge
          </a>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            IPO
          </a>
          <br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Refferal Program
          </a>
          <br />
          
          <br />
        </div>
        <div className="col-12 col-md-6 col-lg-4 p-3 p-md-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Coin
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Understanding Mutual Funds
          </a>
          <br />
          <Link to="/about" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            About Coin
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Buying and Selling through Coin
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Starting an SIP
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Managing your Portfolio
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Coin App
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Moving to Coin
          </Link>
          <br />
          <Link to="/signup" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Government Securities
          </Link>
          
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
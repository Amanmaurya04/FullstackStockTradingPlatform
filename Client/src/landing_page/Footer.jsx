import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col-12 col-lg mb-4 mb-lg-0">
            <img src="/media/images/logo.svg" className="footer-logo" />
            <p>
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>
          <div className="col-6 col-md-4 col-lg">
            <p>Company</p>
            <Link to="/about" onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">About</Link>
            <br /><br/>
            <Link to="product" onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Products</Link>
            <br /><br/>
            <Link to="price" onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Pricing</Link>
            <br /><br/>
            <Link to='product' onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Referral programme</Link>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Careers</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Zerodha.tech</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Press & media</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Zerodha cares (CSR)</a>
            <br />
          </div>
          <div className="col-6 col-md-4 col-lg">
            <p>Support</p>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Contact</a>
            <br /><br/>
            <Link to="/support" onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Support portal</Link>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Z-Connect blog</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">List of charges</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Downloads & resources</a>
            <br />
          </div>
          <div className="col-6 col-md-4 col-lg mt-4 mt-md-0">
            <p>Account</p>
            <Link to="signup" onClick={()=> scrollTo(0,0)} className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Open an account</Link>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">Fund transfer</a>
            <br /><br/>
            <a className="text-decoration-none" style={{color:"gray", fontSize: "14px"}} href="">60 day challenge</a>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
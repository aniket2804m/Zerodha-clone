import React from "react";

function Hero() {
    return ( 
        <div className="container mt-5">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Charges</h1>
        <h3 className="mt-4 text-muted fs-4">List of all charges and taxes</h3>
 
        <div className="row mt-5">
        <div className="col-4 p-3 mt-5">
          <h1 className="">₹0</h1>
          <h4 className="mt-5">Free equity delivery</h4>
          <p> All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <h1 className="">₹20</h1>
          <h4 className="mt-5">Intraday and F&O trades</h4>
          <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <h1 className="">₹0</h1>
          <h4 className="mt-5">Free direct MF</h4>
          <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>

        </div>
      </div>
    </div>
     );
}

export default Hero;
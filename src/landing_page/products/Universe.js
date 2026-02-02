import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="mt-3">The Zerodha Universe</h1>

        <p className="text-muted mt-3 mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/img1.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.{" "}
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/img2.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/img3.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
      </div>

      <div className="row text-center mt-5">
      <div className="col-4">
          <img src="media/images/img4.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-4">
          <img src="media/images/img5.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
       
        <div className="col-4">
          <img src="media/images/img6.png" />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <button className="p-2 btn btn-primary fs-5 mt-5 mb-5" style={{width:"20%", margin:"0 auto"}}>Sign up for free</button>
      </div>

      
    </div>
  );
}

export default Universe;

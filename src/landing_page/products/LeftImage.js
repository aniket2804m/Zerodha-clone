import React from "react";

function LeftImage({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
        <div className="row ">
            <div className="col-6">
                <img src={imageURL} />
            </div>
            <div className="col-6 p-5 mt-5 ">
                <h1>{productName}</h1>
                <p>{productDescription}</p>

                <div>
                <a href={tryDemo}>Try Demo</a>
                <a href={learnMore} style={{marginLeft:"50px"}}>Lern More</a>
                </div>

                <div className="mt-5">
                <a href={googlePlay}><img src="media/images/googleplay.png" alt="Google Image"/></a>
                <a href={appStore} style={{marginLeft:"50px"}}><img src="media/images/AppStore.png" alt="AppStor Image"/></a>
                </div>

            </div>
        </div>
    </div>

  );
}

export default LeftImage;

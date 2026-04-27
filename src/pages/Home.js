import React from "react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gray-100 py-16">
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-3">Welcome to My Website</h1>
          <p className="text-gray-600 mb-4">
            React + Redux + Node Project Structure
          </p>

          <button className="btn btn-primary px-4 py-2">
            Get Started
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="container py-5"></div>
      <div className="row">
          <div className="col-md-4">
            <div className="card shadow-lg border-0">
              <div className="card-body text-center">
                <h5 className="card-title">Fast</h5>
                <p>Redux Toolkit optimized performance</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-lg border-0">
              <div className="card-body text-center">
                <h5 className="card-title">Secure</h5>
                <p>Node js backend with JWT auth</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-lg border-0">
              <div className="card-body text-center">
                <h5 className="card-title">Scalable</h5>
                <p>Proper folder architecture</p>
              </div>
               </div>
          </div>
        </div>
      </div>
    
  );
};

export default Home;
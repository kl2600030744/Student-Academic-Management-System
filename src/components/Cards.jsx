
function Cards() {
  return (
    <div className="container mt-4">
      <div className="row g-3">

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">React</h5>
              <p className="card-text">
                Learn React components.
              </p>
              <button className="btn btn-primary">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Bootstrap</h5>
              <p className="card-text">
                Learn Bootstrap styling.
              </p>
              <button className="btn btn-success">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">JavaScript</h5>
              <p className="card-text">
                Learn JavaScript basics.
              </p>
              <button className="btn btn-warning">
                Learn More
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cards;

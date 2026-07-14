import React from "react";

const data = {
  categories: [
    {
      id: 1,
      name: "Teddy Bear",
    },
    {
      id: 2,
      name: "Pokemon",
    },
    {
      id: 3,
      name: "Anime",
    },
  ],

  brands: [
    {
      id: 1,
      name: "PuffBear",
    },
    {
      id: 2,
      name: "Bandai",
    },
    {
      id: 3,
      name: "Sanrio",
    },
  ],

  product: [
    {
      id: 1,
      name: "Brown Teddy Bear",
      price: 250000,
      inStock: true,
    },
    {
      id: 2,
      name: "Pikachu Plush",
      price: 350000,
      inStock: true,
    },
    {
      id: 3,
      name: "Totoro Plush",
      price: 450000,
      inStock: false,
    },
    {
      id: 4,
      name: "Hello Kitty Plush",
      price: 300000,
      inStock: true,
    },
  ],
};

const BoostrapPage = () => {
  return (
    <div className="container">
      <div className="row" style={{ marginBottom: "10px" }}>
        {/* Header row */}
        <div className="col">Column 1</div>
        <div className="col">Column 2</div>
      </div>
      <div className="row" style={{ marginBottom: "10px" }}>
        {/* Menu row */}
      </div>

      <div className="row" style={{ marginBottom: "10px" }}>
        {/* Content row */}
        <div className="col col-12 col-sm-4 col-md-3 col-lg-2">
          <h3>Category</h3>
          <ul>
            {data?.categories?.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
            {data?.categories?.map((c) => (
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value={c.id}
                  id="checkItem"
                />
                <label className="form-check-label" for="checkItem">
                  {" "}
                  {c.name}{" "}
                </label>
              </div>
            ))}
          </ul>

          <h3>Brand</h3>
          <ul>
            {data?.brands?.map((b) => (
              <li key={b.id}>{b.name}</li>
            ))}
            {data?.brands?.map((b) => (
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value={b.id}
                  id="checkItem"
                />
                <label className="form-check-label" for="checkItem">
                  {" "}
                  {b.name}{" "}
                </label>
              </div>
            ))}
          </ul>
        </div>
        <div className="col col-12 col-sm-4 col-md-6 col-lg-8">
          <h3>Product list</h3>
          <table className="table table-hover table-striped">
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Price</th>
                <th>InStock</th>
              </tr>
            </thead>
            <tbody>
              {data?.product?.map((p) => (
                <tr key={p?.id}>
                  <td>{p?.id}</td>
                  <td>{p?.name}</td>
                  <td>{p?.price}</td>
                  <td>{p?.inStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <h3>Sale-off</h3>
          <div className="table table-hover table-striped">
            <div className="row">
              {data?.saleOff?.map((s) => (
                <div
                  className="col col-12 col-sm-6 col-md-4 col-lg-3"
                  style={{
                    marginBottom: "10px",
                    padding: "5px",
                    border: "none",
                  }}
                  key={s.id}
                >
                  <div class="card" style={{ width: "100%" }}>
                    <img
                      src="/anh-hoa-tulip-26.jpg"
                      class="card-img-top"
                      alt="..."
                    />
                    <div class="card-body">
                      <p class="card-text">{s.pName}</p>
                      <a href="#" class="btn btn-primary">
                        Add Cart
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <h3>Feedback Form</h3>
          <form>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="text"
                className="form-control"
                placeholder="Input an email"
              ></input>
            </div>
            <div className="mb-3">
              <label className="form-label">Phone number</label>
              <input
                type="text"
                className="form-control"
                placeholder="Input phone number"
              ></input>
            </div>
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <div className="form-check form-check-inline">
                <input
                  type="radio"
                  className="form-check-input"
                  value="male"
                  id="rbMale"
                  name="rbGender"
                  defaultChecked
                />
                <label className="form-check-label" for="rbMale">
                  Male
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  type="radio"
                  className="form-check-input"
                  value="male"
                  id="rbFeMale"
                  name="rbGender"
                />
                <label className="form-check-label" for="rbFeMale">
                  FeMale
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  type="radio"
                  className="form-check-input"
                  value="male"
                  id="rbOther"
                  name="rbGender"
                />
                <label className="form-check-label" for="rbOther">
                  Other
                </label>
              </div>
            </div>
          </form>
        </div>
        <div className="col col-12 col-sm-4 col-md-3 col-lg-2">Right</div>
      </div>
      <div className="row" style={{ marginBottom: "10px" }}>
        <div className="col col-12 col-sm-4 col-xl-3">Column 1</div>
        <div className="col col-12 col-sm-4 col-xl-3">Column 2</div>
        <div className="col col-12 col-sm-4 col-xl-3">Column 3</div>
        <div className="col col-12 col-sm-4 col-xl-3">Column 4</div>
      </div>
    </div>
  );
};

export default BoostrapPage;

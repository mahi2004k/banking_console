
function Header() {
  return (
    <nav className="navbar bg-white shadow-sm px-4 py-3">

      <div className="container-fluid">

        {/* Page Title */}
        <h5 className="mb-0">
          Banking Management System
        </h5>

        {/* Right Side */}
        <div className="d-flex align-items-center gap-3">

          {/* Search */}
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
            style={{ width: "180px" }}
          />

          {/* Notification */}
          <span className="fs-5">
            🔔
          </span>

          {/* Profile */}
          <div className="d-flex align-items-center gap-2">

            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px" }}
            >
              A
            </div>

            <div>
              <small className="fw-bold">
                Admin User
              </small>

              <br />

              <small className="text-secondary">
                Administrator
              </small>
            </div>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Header;

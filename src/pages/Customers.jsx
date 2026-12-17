
import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { initialCustomers } from "../data/customerData";
import { validateCustomer } from "../utils/validation";

function Customers() {
  const [customers, setCustomers] = useLocalStorage(
  "banking_customers",
  initialCustomers
);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [editId, setEditId] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  function clearForm() {
    setName("");
    setEmail("");
    setPhone("");
    setErrors({});
    setEditId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateCustomer(
      name,
      email,
      phone
    );

    setErrors(validationErrors);
    setMessage("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (editId !== null) {
      setCustomers((currentCustomers) =>
        currentCustomers.map((customer) =>
          customer.id === editId
            ? { ...customer, name, email, phone }
            : customer
        )
      );

      setMessage("Customer updated successfully!");
    } else {
      const newCustomer = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        status: "Active",
      };

      setCustomers((currentCustomers) => [
        ...currentCustomers,
        newCustomer,
      ]);

      setMessage("Customer added successfully!");
    }

    clearForm();
  }

  function handleEdit(customer) {
    setEditId(customer.id);
    setName(customer.name);
    setEmail(customer.email);
    setPhone(customer.phone);
    setErrors({});
    setMessage("");
  }

  function handleDelete(id) {
  setSelectedCustomerId(id);
  setShowModal(true);
}

function confirmDelete() {
  setCustomers((currentCustomers) =>
    currentCustomers.filter(
      (customer) => customer.id !== selectedCustomerId
    )
  );

  if (editId === selectedCustomerId) {
    clearForm();
  }

  setShowModal(false);
  setSelectedCustomerId(null);
  setMessage("Customer deleted successfully!");
}

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      customer.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h2>Customer Management</h2>
      <p className="text-muted">
        Manage customer information.
      </p>

      {message && (
        <div className="alert alert-success alert-dismissible">
          {message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage("")}
          ></button>
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5>
            {editId !== null ? "Edit Customer" : "Add New Customer"}
          </h5>

          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Name</label>
                <input
                  className={`form-control ${
                    errors.name ? "is-invalid" : ""
                  }`}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter name"
                />
                {errors.name && (
                  <div className="invalid-feedback">
                    {errors.name}
                  </div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className={`form-control ${
                    errors.email ? "is-invalid" : ""
                  }`}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter email"
                />
                {errors.email && (
                  <div className="invalid-feedback">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label">Phone</label>
                <input
                  className={`form-control ${
                    errors.phone ? "is-invalid" : ""
                  }`}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                />
                {errors.phone && (
                  <div className="invalid-feedback">
                    {errors.phone}
                  </div>
                )}
              </div>

              <div className="col-12">
                <button className="btn btn-primary me-2" type="submit">
                  {editId !== null ? "Update Customer" : "Add Customer"}
                </button>

                {editId !== null && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={clearForm}
                  >
                    Cancel
                  </button>
                )}
              </div>

            </div>
          </form>
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search customers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={filterStatus}
            onChange={(event) => setFilterStatus(event.target.value)}
          >
            <option value="All">All Customers</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h5>Customer List</h5>

          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>
                        <span
                          className={`badge ${
                            customer.status === "Active"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(customer)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(customer.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
  <div
    className="modal d-block"
    tabIndex="-1"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Confirm Delete</h5>

          <button
            className="btn-close"
            onClick={() => setShowModal(false)}
          ></button>
        </div>

        <div className="modal-body">
          Are you sure you want to delete this customer?
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>

          <button
            className="btn btn-danger"
            onClick={confirmDelete}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default Customers;

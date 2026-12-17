
import { useState } from "react";
import { useBank } from "../context/BankContext";

function Accounts() {
  const { accounts, setAccounts } = useBank();

  const [accountNumber, setAccountNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [accountType, setAccountType] = useState("Savings");
  const [balance, setBalance] = useState("");

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const [editId, setEditId] = useState(null);

  // Add or update account
  function handleSubmit(event) {
    event.preventDefault();

    if (
      !accountNumber.trim() ||
      !customerName.trim() ||
      balance === "" ||
      Number(balance) < 0
    ) {
      alert("Please enter valid account details.");
      return;
    }

    const duplicate = accounts.some(
      (account) =>
        account.accountNumber === accountNumber.trim() &&
        account.id !== editId
    );

    if (duplicate) {
      alert("This account number already exists.");
      return;
    }

    if (editId !== null) {
      const updatedAccounts = accounts.map((account) =>
        account.id === editId
          ? {
              ...account,
              accountNumber: accountNumber.trim(),
              customerName: customerName.trim(),
              accountType,
              balance: Number(balance),
            }
          : account
      );

      setAccounts(updatedAccounts);
      setEditId(null);
    } else {
      const newAccount = {
        id: Date.now(),
        accountNumber: accountNumber.trim(),
        customerName: customerName.trim(),
        accountType,
        balance: Number(balance),
        status: "Active",
      };

      setAccounts([...accounts, newAccount]);
    }

    clearForm();
  }

  // Clear form fields
  function clearForm() {
    setAccountNumber("");
    setCustomerName("");
    setAccountType("Savings");
    setBalance("");
    setEditId(null);
  }

  // Load account details for editing
  function handleEdit(account) {
    setEditId(account.id);
    setAccountNumber(account.accountNumber);
    setCustomerName(account.customerName);
    setAccountType(account.accountType);
    setBalance(String(account.balance));
  }

  // Delete account
  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this account?"
    );

    if (confirmed) {
      setAccounts(
        accounts.filter((account) => account.id !== id)
      );

      if (editId === id) {
        clearForm();
      }
    }
  }

  // Search and filter
  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch =
      account.customerName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      account.accountNumber.includes(search);

    const matchesType =
      filterType === "All" ||
      account.accountType === filterType;

    return matchesSearch && matchesType;
  });

  // Format balance as Indian currency
  function formatCurrency(amount) {
    return amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  }

  return (
    <div>
      <div className="mb-4">
        <h2>Account Management</h2>
        <p className="text-muted">
          Create and manage bank accounts.
        </p>
      </div>

      {/* Account Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">
            {editId !== null ? "Edit Account" : "Add New Account"}
          </h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">
                  Account Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter account number"
                  value={accountNumber}
                  onChange={(event) =>
                    setAccountNumber(event.target.value)
                  }
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Customer Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(event) =>
                    setCustomerName(event.target.value)
                  }
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Account Type
                </label>

                <select
                  className="form-select"
                  value={accountType}
                  onChange={(event) =>
                    setAccountType(event.target.value)
                  }
                >
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Opening Balance (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  placeholder="Enter balance"
                  value={balance}
                  onChange={(event) =>
                    setBalance(event.target.value)
                  }
                />
              </div>

              <div className="col-12">
                <button
                  type="submit"
                  className="btn btn-primary me-2"
                >
                  {editId !== null ? "Update Account" : "Add Account"}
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

      {/* Search and Filter */}
      <div className="row g-3 mb-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search by customer or account number"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={filterType}
            onChange={(event) => setFilterType(event.target.value)}
          >
            <option value="All">All Account Types</option>
            <option value="Savings">Savings</option>
            <option value="Current">Current</option>
          </select>
        </div>
      </div>

      {/* Account Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Account List</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Account Number</th>
                  <th>Customer</th>
                  <th>Type</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAccounts.length > 0 ? (
                  filteredAccounts.map((account) => (
                    <tr key={account.id}>
                      <td>{account.accountNumber}</td>
                      <td>{account.customerName}</td>
                      <td>{account.accountType}</td>
                      <td>{formatCurrency(account.balance)}</td>

                      <td>
                        <span
                          className={`badge ${
                            account.status === "Active"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {account.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(account)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(account.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center text-muted"
                    >
                      No accounts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="text-muted mb-0">
            Showing {filteredAccounts.length} of {accounts.length} accounts
          </p>
        </div>
      </div>
    </div>
  );
}

export default Accounts;

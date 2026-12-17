
import { useState } from "react";
import { useBank } from "../context/BankContext";

function Transactions() {
  const {
    accounts,
    setAccounts,
    transactions,
    setTransactions,
  } = useBank();

  // Deposit and withdrawal form states
  const [accountNumber, setAccountNumber] = useState("");
  const [type, setType] = useState("Deposit");
  const [amount, setAmount] = useState("");

  // Search, filter and sorting states
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  // Money transfer form states
  const [senderAccount, setSenderAccount] = useState("");
  const [receiverAccount, setReceiverAccount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferMessage, setTransferMessage] = useState("");
  const [transferError, setTransferError] = useState("");

  // Format amount into Indian currency
  function formatCurrency(value) {
    return Number(value).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  }

  // Deposit and withdrawal function
  function handleTransaction(event) {
    event.preventDefault();

    const selectedAccount = accounts.find(
      (account) => account.accountNumber === accountNumber
    );

    const transactionAmount = Number(amount);

    if (!selectedAccount) {
      alert("Please select a valid account.");
      return;
    }

    if (!Number.isFinite(transactionAmount) || transactionAmount <= 0) {
      alert("Please enter a valid amount greater than zero.");
      return;
    }

    if (
      type === "Withdrawal" &&
      transactionAmount > Number(selectedAccount.balance)
    ) {
      alert("Insufficient balance.");
      return;
    }

    const newBalance =
      type === "Deposit"
        ? Number(selectedAccount.balance) + transactionAmount
        : Number(selectedAccount.balance) - transactionAmount;

    // Update account balance
    setAccounts((currentAccounts) =>
      currentAccounts.map((account) =>
        account.id === selectedAccount.id
          ? { ...account, balance: newBalance }
          : account
      )
    );

    // Create transaction record
    const newTransaction = {
      id: Date.now(),
      accountNumber: selectedAccount.accountNumber,
      customerName: selectedAccount.customerName,
      type,
      amount: transactionAmount,
      date: new Date().toISOString().slice(0, 10),
      status: "Success",
    };

    // Save transaction
    setTransactions((currentTransactions) => [
      newTransaction,
      ...currentTransactions,
    ]);

    setAccountNumber("");
    setAmount("");

    alert("Transaction completed successfully!");
  }

  // Money transfer function
  function handleTransfer(event) {
    event.preventDefault();

    setTransferMessage("");
    setTransferError("");

    const amount = Number(transferAmount);

    // Validate account selection
    if (!senderAccount || !receiverAccount) {
      setTransferError("Please select both accounts.");
      return;
    }

    // Validate different accounts
    if (senderAccount === receiverAccount) {
      setTransferError(
        "Sender and receiver must be different accounts."
      );
      return;
    }

    // Validate amount
    if (!Number.isFinite(amount) || amount <= 0) {
      setTransferError("Enter a valid amount greater than zero.");
      return;
    }

    // Find sender
    const sender = accounts.find(
      (account) => account.accountNumber === senderAccount
    );

    // Find receiver
    const receiver = accounts.find(
      (account) => account.accountNumber === receiverAccount
    );

    if (!sender || !receiver) {
      setTransferError("Selected account could not be found.");
      return;
    }

    if (sender.status !== "Active" || receiver.status !== "Active") {
      setTransferError("Both accounts must be active.");
      return;
    }

    // Check sender balance
    if (Number(sender.balance) < amount) {
      setTransferError("Insufficient account balance.");
      return;
    }

    // Update sender and receiver balances
    setAccounts((currentAccounts) =>
      currentAccounts.map((account) => {
        if (account.accountNumber === senderAccount) {
          return {
            ...account,
            balance: Number(account.balance) - amount,
          };
        }

        if (account.accountNumber === receiverAccount) {
          return {
            ...account,
            balance: Number(account.balance) + amount,
          };
        }

        return account;
      })
    );

    // Create transfer transaction
    const newTransaction = {
      id: Date.now(),
      accountNumber: senderAccount,
      customerName: sender.customerName,
      type: "Transfer",
      amount,
      date: new Date().toISOString().slice(0, 10),
      status: "Success",
      receiverAccountNumber: receiverAccount,
      receiverCustomerName: receiver.customerName,
    };

    // Save transfer history
    setTransactions((currentTransactions) => [
      newTransaction,
      ...currentTransactions,
    ]);

    setTransferMessage("Money transferred successfully!");

    // Reset transfer form
    setSenderAccount("");
    setReceiverAccount("");
    setTransferAmount("");
  }

  // Search, filter and sort transactions
  const filteredTransactions = transactions
    .filter((transaction) => {
      const searchText = search.toLowerCase();

      const customerName = String(
        transaction.customerName || ""
      ).toLowerCase();

      const account = String(
        transaction.accountNumber || ""
      ).toLowerCase();

      const receiverAccount = String(
        transaction.receiverAccountNumber || ""
      ).toLowerCase();

      const receiverName = String(
        transaction.receiverCustomerName || ""
      ).toLowerCase();

      return (
        customerName.includes(searchText) ||
        account.includes(searchText) ||
        receiverAccount.includes(searchText) ||
        receiverName.includes(searchText)
      );
    })
    .filter((transaction) => {
      return (
        filterType === "All" ||
        transaction.type === filterType
      );
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date) - new Date(a.date);
      }

      if (sortOrder === "oldest") {
        return new Date(a.date) - new Date(b.date);
      }

      if (sortOrder === "highest") {
        return Number(b.amount) - Number(a.amount);
      }

      if (sortOrder === "lowest") {
        return Number(a.amount) - Number(b.amount);
      }

      return 0;
    });

  return (
    <div>
      <h2 className="mb-2">Transaction Management</h2>

      <p className="text-muted mb-4">
        Manage deposits, withdrawals and money transfers.
      </p>

      {/* Deposit and Withdrawal Form */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0">Create Transaction</h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleTransaction}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">
                  Select Account
                </label>

                <select
                  className="form-select"
                  value={accountNumber}
                  onChange={(event) =>
                    setAccountNumber(event.target.value)
                  }
                  required
                >
                  <option value="">Choose Account</option>

                  {accounts
                    .filter((account) => account.status === "Active")
                    .map((account) => (
                      <option
                        key={account.id}
                        value={account.accountNumber}
                      >
                        {account.accountNumber} - {account.customerName}
                      </option>
                    ))}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">
                  Transaction Type
                </label>

                <select
                  className="form-select"
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                >
                  <option value="Deposit">Deposit</option>
                  <option value="Withdrawal">Withdrawal</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">
                  Amount (₹)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className="form-control"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  required
                />
              </div>

              <div className="col-12">
                <button
                  className="btn btn-primary"
                  type="submit"
                >
                  Process Transaction
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* Money Transfer Form */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0">Transfer Money</h5>
        </div>

        <div className="card-body">

          {transferMessage && (
            <div className="alert alert-success">
              {transferMessage}
            </div>
          )}

          {transferError && (
            <div className="alert alert-danger">
              {transferError}
            </div>
          )}

          <form onSubmit={handleTransfer}>
            <div className="row g-3">

              {/* Sender */}
              <div className="col-md-6">
                <label className="form-label">
                  From Account
                </label>

                <select
                  className="form-select"
                  value={senderAccount}
                  onChange={(event) =>
                    setSenderAccount(event.target.value)
                  }
                  required
                >
                  <option value="">Select Sender Account</option>

                  {accounts
                    .filter((account) => account.status === "Active")
                    .map((account) => (
                      <option
                        key={account.accountNumber}
                        value={account.accountNumber}
                      >
                        {account.customerName} - {account.accountNumber}
                      </option>
                    ))}
                </select>
              </div>

              {/* Receiver */}
              <div className="col-md-6">
                <label className="form-label">
                  To Account
                </label>

                <select
                  className="form-select"
                  value={receiverAccount}
                  onChange={(event) =>
                    setReceiverAccount(event.target.value)
                  }
                  required
                >
                  <option value="">Select Receiver Account</option>

                  {accounts
                    .filter((account) => account.status === "Active")
                    .map((account) => (
                      <option
                        key={account.accountNumber}
                        value={account.accountNumber}
                      >
                        {account.customerName} - {account.accountNumber}
                      </option>
                    ))}
                </select>
              </div>

              {/* Transfer Amount */}
              <div className="col-md-6">
                <label className="form-label">
                  Transfer Amount (₹)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className="form-control"
                  placeholder="Enter amount"
                  value={transferAmount}
                  onChange={(event) =>
                    setTransferAmount(event.target.value)
                  }
                  required
                />
              </div>

              {/* Transfer Button */}
              <div className="col-md-6 d-flex align-items-end">
                <button
                  type="submit"
                  className="btn btn-success w-100"
                >
                  Transfer Money
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* Search, Filter and Sort */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <h5 className="mb-3">Find Transactions</h5>

          <div className="row g-3">

            {/* Search */}
            <div className="col-md-4">
              <label className="form-label">
                Search
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Customer or account number"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            {/* Filter */}
            <div className="col-md-4">
              <label className="form-label">
                Transaction Type
              </label>

              <select
                className="form-select"
                value={filterType}
                onChange={(event) => setFilterType(event.target.value)}
              >
                <option value="All">All Transactions</option>
                <option value="Deposit">Deposits</option>
                <option value="Withdrawal">Withdrawals</option>
                <option value="Transfer">Transfers</option>
              </select>
            </div>

            {/* Sort */}
            <div className="col-md-4">
              <label className="form-label">
                Sort By
              </label>

              <select
                className="form-select"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Amount</option>
                <option value="lowest">Lowest Amount</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* Transaction History Table */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-3">
          <h5 className="mb-1">Transaction History</h5>

          <small className="text-muted">
            Showing {filteredTransactions.length} transactions
          </small>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Account Details</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id}>

                      <td>
                        <div className="fw-semibold">
                          {transaction.customerName}
                        </div>

                        {transaction.receiverCustomerName && (
                          <small className="text-muted">
                            To: {transaction.receiverCustomerName}
                          </small>
                        )}
                      </td>

                      <td>
                        <div>
                          <small className="text-muted">
                            From / Account
                          </small>

                          <div>
                            {transaction.accountNumber}
                          </div>
                        </div>

                        {transaction.receiverAccountNumber && (
                          <div className="mt-2">
                            <small className="text-muted">
                              To Account
                            </small>

                            <div>
                              {transaction.receiverAccountNumber}
                            </div>
                          </div>
                        )}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            transaction.type === "Deposit"
                              ? "bg-success"
                              : transaction.type === "Withdrawal"
                              ? "bg-danger"
                              : "bg-primary"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>

                      <td className="fw-semibold">
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td>{transaction.date}</td>

                      <td>
                        <span
                          className={`badge ${
                            transaction.status === "Success"
                              ? "bg-success"
                              : transaction.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-danger"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center text-muted py-4"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Transactions;

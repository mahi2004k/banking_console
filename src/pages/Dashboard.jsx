
import { useBank } from "../context/BankContext";
import { initialCustomers } from "../data/customerData";
import { useLocalStorage } from "../hooks/useLocalStorage";

function Dashboard() {
  const { accounts, transactions } = useBank();

  const [customers] = useLocalStorage(
    "banking_customers",
    initialCustomers
  );

  // Calculate dashboard statistics
  const totalCustomers = customers.length;

  const totalAccounts = accounts.length;

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance || 0),
    0
  );

  const totalTransactions = transactions.length;

  const successfulTransactions = transactions.filter(
    (transaction) => transaction.status === "Success"
  ).length;

  // Dashboard statistics
  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: "👥",
      color: "primary",
    },
    {
      title: "Total Accounts",
      value: totalAccounts,
      icon: "💳",
      color: "success",
    },
    {
      title: "Total Balance",
      value: totalBalance.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
      }),
      icon: "💰",
      color: "warning",
    },
    {
      title: "Total Transactions",
      value: totalTransactions,
      icon: "📊",
      color: "info",
    },
    {
      title: "Successful Transactions",
      value: successfulTransactions,
      icon: "✅",
      color: "success",
    },
  ];

  // Get latest five transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Format transaction amount
  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  };

  return (
    <div>
      {/* Dashboard Heading */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-2">
        <div>
          <h3 className="fw-bold mb-1">Dashboard</h3>
          <p className="text-muted mb-0">
            Welcome to your Banking Console.
          </p>
        </div>

        <span className="badge bg-primary fs-6 align-self-start align-self-sm-center">
          Admin Panel
        </span>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => (
          <div
            className="col-12 col-sm-6 col-xl-4"
            key={stat.title}
          >
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="me-2">
                    <p className="text-muted mb-2">
                      {stat.title}
                    </p>

                    <h4 className="fw-bold mb-0 text-break">
                      {stat.value}
                    </h4>
                  </div>

                  <span className="fs-1">
                    {stat.icon}
                  </span>
                </div>

                <span className={`badge bg-${stat.color} mt-3`}>
                  Overview
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">
            Recent Transactions
          </h5>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="text-nowrap">Customer</th>
                  <th className="text-nowrap">Account Number</th>
                  <th>Type</th>
                  <th className="text-nowrap">Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentTransactions.length > 0 ? (
                  recentTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="text-nowrap">
                        {transaction.customerName}
                      </td>

                      <td className="text-nowrap">
                        {transaction.accountNumber}
                      </td>

                      <td>
                        <span className="badge bg-secondary">
                          {transaction.type}
                        </span>
                      </td>

                      <td className="text-nowrap fw-semibold">
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td className="text-nowrap">
                        {transaction.date}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            transaction.status === "Success"
                              ? "bg-success"
                              : "bg-warning text-dark"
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
                      className="text-center py-4 text-muted"
                    >
                      No transactions available.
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

export default Dashboard;

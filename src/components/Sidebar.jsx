
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { title: "Dashboard", path: "/dashboard", icon: "📊" },
    { title: "Customers", path: "/customers", icon: "👥" },
    { title: "Accounts", path: "/accounts", icon: "💳" },
    { title: "Transactions", path: "/transactions", icon: "💰" },
    { title: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <div className="bg-dark text-white min-vh-100 p-3">
      <h4 className="text-center mb-4">
        Banking Console
      </h4>

      <ul className="nav nav-pills flex-column gap-2">
        {menuItems.map((item) => (
          <li className="nav-item" key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `nav-link text-white ${
                  isActive ? "active bg-primary" : ""
                }`
              }
            >
              <span className="me-2">{item.icon}</span>
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;

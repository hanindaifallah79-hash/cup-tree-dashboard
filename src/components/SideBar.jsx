import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers, FaSignOutAlt, FaPalette } from 'react-icons/fa';

function SideBar({ activePage, onPageChange, onLogout }) {
  const navItem = [
    { id: 'dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { id: 'products', label: 'Products', icon: FaBoxOpen },
    { id: 'orders', label: 'Orders', icon: FaShoppingCart },
    { id: 'users', label: 'Users', icon: FaUsers },
    { id: 'inspirationAPI', label: 'InspirationAPI', icon: FaPalette}
  ];

  return (
    <aside className="sidebar">
      <h2>Admin</h2>
      <nav>
        <ul className="nav-list">
          {navItem.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onPageChange(item.id)}
              >
                <Icon className="nav-icon" />
                {item.label}
              </li>
            );
          })}

          <li className="nav-item log-item" onClick={onLogout}>
            <FaSignOutAlt className="nav-icon" />
            Logout
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default SideBar;

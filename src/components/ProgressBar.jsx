import { productsData, OrdersData, usersData } from "../data/data";
import "../styles/ProgressBar.css";

function ProgressBar() {
  const totalProducts = productsData.length;
  const activeProducts = productsData.filter(p => p.active).length;
  const productPercentage = (activeProducts / totalProducts) * 100;

  const totalOrders = OrdersData.length;
  const shippedOrders = OrdersData.filter(o => o.active).length;
  const orderPercentage = (shippedOrders / totalOrders) * 100;

  const totalUsers = usersData.length;

  return (
    <div className="progress-container">
      <h3>Performance Metrics</h3>
      
      <div className="progress-item">
        <div className="progress-header">
          <span className="progress-label">Active Products</span>
          <span className="progress-count">{activeProducts} / {totalProducts}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${productPercentage}%` }}></div>
        </div>
        <span className="progress-percentage">{productPercentage.toFixed(1)}%</span>
      </div>

      <div className="progress-item">
        <div className="progress-header">
          <span className="progress-label">Shipped Orders</span>
          <span className="progress-count">{shippedOrders} / {totalOrders}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill shipped" style={{ width: `${orderPercentage}%` }}></div>
        </div>
        <span className="progress-percentage">{orderPercentage.toFixed(1)}%</span>
      </div>

      <div className="progress-item">
        <div className="progress-header">
          <span className="progress-label">Total Statistics</span>
          <span className="progress-count">{totalProducts + totalOrders + totalUsers}</span>
        </div>
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-value">{totalProducts}</span>
            <span className="stat-label">Products</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{totalOrders}</span>
            <span className="stat-label">Orders</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{totalUsers}</span>
            <span className="stat-label">Users</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;

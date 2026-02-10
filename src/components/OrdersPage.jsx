import { OrdersData } from "../data/data";
import { useState } from "react";
import OrderModal from "./OrderModal";

function OrdersPage() {
    const [orders, setOrders] = useState(OrdersData);
    const [showForm, setShowForm] = useState(false);
    const [editingOrder, setEditingOrder] = useState(null);
    const [formData, setFormData] = useState({ productId: "", quantity: "", active: false });

    const deleteOrder = (id) => {
        setOrders(orders.filter((o) => o.orderId !== id ))
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckboxChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.checked });
    };

    const openAddForm = () => {
        setEditingOrder(null);
        setFormData({ productId: "", quantity: "", active: false });
        setShowForm(true);
    };

    const openEditForm = (order) => {
        setEditingOrder(order);
        setFormData({ productId: order.productId, quantity: order.quantity, active: order.active });
        setShowForm(true);
    };

    const closeForm = () => {
        setEditingOrder(null);
        setFormData({ productId: "", quantity: "", active: false });
        setShowForm(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingOrder) {
            setOrders(orders.map(o => o.orderId === editingOrder.orderId ? { ...o, productId: Number(formData.productId), quantity: Number(formData.quantity), active: !!formData.active } : o));
        } else {
            const newOrder = { orderId: Date.now(), productId: Number(formData.productId), quantity: Number(formData.quantity), active: !!formData.active };
            setOrders([...orders, newOrder]);
        }
        closeForm();
    };

    return (
        <div>
            <OrderModal 
                showForm={showForm}
                editingOrder={editingOrder}
                formData={formData}
                handleInputChange={handleInputChange}
                handleCheckboxChange={handleCheckboxChange}
                handleSubmit={handleSubmit}
                closeForm={closeForm}
            />

            <div className="page-header">
                <h2>Orders</h2>
                <button className="btn-add" onClick={openAddForm}>Add Order</button>   
            </div>

            <table className="table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Product ID</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.orderId}>
                            <td>{order.orderId}</td>
                            <td>{order.productId}</td>
                            <td>{order.quantity}</td>
                            <td><span className={order.active ? "badge active" : "badge inactive"}>{order.active ? "Shipped" : "Not Shipped"}</span></td>
                            <td>
                                <button className="edit-btn" onClick={() => openEditForm(order)}>Edit</button>
                                <button className="delete-btn" onClick={() => deleteOrder(order.orderId)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default OrdersPage;

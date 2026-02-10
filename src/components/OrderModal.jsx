function OrderModal({
  showForm,
  editingOrder,
  formData,
  handleInputChange,
  handleCheckboxChange,
  handleSubmit,
  closeForm,
}) {
  return (
    <>
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingOrder ? "Edit Order" : "Add New Order"}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product ID</label>
                <input
                  type="number"
                  name="productId"
                  value={formData.productId}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Status (Shipped)</label>
                <input
                  type="checkbox"
                  name="active"
                  checked={!!formData.active}
                  onChange={handleCheckboxChange}
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn-submit">
                  {editingOrder ? "Update Order" : "Add Order"}
                </button>
                <button type="button" className="btn-cancel" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default OrderModal;

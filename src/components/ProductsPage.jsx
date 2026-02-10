import { productsData } from "../data/data";
import { useState } from "react";
function ProductsPage() {
    const [products, setProducts] = useState(productsData);
    const [formData, setFormData] = useState({
        name: "",
        image: "",
        price: "",
        stock: "",
        active: "",
    });
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const deleteProduct = (id) => {
        setProducts(products.filter((p) => p.id !== id))
    };
    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    };
    const openAddForm=()=>{
        setEditingProduct(null);
        setFormData({ name: "",
        image: "",
        price: "",
        stock: "",
        active: "",})
        setShowForm(true);
    }
     const closeAddForm=()=>{
        setEditingProduct(false);
        setFormData({ name: "",
        image: "",
        price: "",
        stock: "",
        active: "",})
        setShowForm(false);
    }
    const openEditForm=(product)=>{
        setEditingProduct(product);
        setFormData({
            name: product.name,
            image: product.image,
            price: product.price,
            stock: product.stock,
            active: product.active,
        });
        setShowForm(true);
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(editingProduct ){
            // Update existing product
            setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...formData } : p));
        } else {
            // Add new product
            const newProduct = { id: Date.now(), ...formData, active: formData.active ? true : false };
            setProducts([...products, newProduct]);
        }
        closeAddForm();
    }
    return (
        <div>
            {showForm && <div className="modal-overlay">
                <div className="modal">
                    <h3 >{editingProduct  ? "Edit Product" : "Add New Product"}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input 
                                type="text" 
                                name="name" 
                                value={formData.name}
                                onChange={handleInputChange}
                                required />
                        </div>

                        <div className="form-group">
                            <label>Image</label>
                            <input 
                                type="text" 
                                name="image" 
                                value={formData.image}
                                onChange={handleInputChange}
                                placeholder="Enter image URL"
                                required />
                        </div>

                        <div className="form-group">
                            <label>Price</label>
                            <input 
                                type="number" 
                                name="price" 
                                value={formData.price}
                                onChange={handleInputChange}
                                placeholder="Enter price"
                                required />
                        </div>

                        <div className="form-group">
                            <label>Stock</label>
                            <input 
                                type="number" 
                                name="stock" 
                                value={formData.stock}
                                onChange={handleInputChange}
                                placeholder="Enter stock quantity"
                                required />
                        </div>

                        <div className="form-group">
                            <label>Active</label>
                            <input 
                                type="checkbox" 
                                name="active" 
                                checked={formData.active}
                                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                            />
                        </div>
                        <div className="form-buttons">
                            <button type="submit" className="btn-submit" >{editingProduct ? "Update Product" : "Add Product"}</button>
                            <button type="button" className="btn-cancel" onClick={closeAddForm}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>}
            <div className="page-header">
                <h2>Products</h2>
                <button className="btn-add" onClick={openAddForm}>Add Product</button>
            </div>
  
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Image</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) =>
                    (<tr key={product.id}>
                        <td>{product.name}</td>
                        <td>  <img src={product.image} alt={product.name} className="product-img" />
                        </td>
                        <td>{product.price}</td>
                        <td>{product.stock}</td>
                        <td><span className={product.active ? "badge active" : "badge inactive"}>
                            {product.active ? "Active" : "out of stock"}</span>
                        </td>
                        <td>
                            <button className="edit-btn" onClick={() => openEditForm(product)}>Edit</button>
                            <button className="delete-btn" onClick={() => deleteProduct(product.id)}>Delete</button>
                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default ProductsPage;
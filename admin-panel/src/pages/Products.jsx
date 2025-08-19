import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { IconButton } from "@mui/material";
import { Edit, Delete, Add, Visibility } from "@mui/icons-material";

import Modal from "./Modal";
import AddProduct from "./AddProduct";

function Products() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const file = formData.get("photo");
    let photoUrl = "";
    if (file && file.size > 0) {
      photoUrl = URL.createObjectURL(file);
    }

    const newProduct = {
      category: formData.get("categorys"),
      name: formData.get("name"),
      quantity: formData.get("quantity"),
      price: formData.get("price"),
      photo: photoUrl,
      id: Date.now(),
    };

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = newProduct;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, newProduct]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (index) => {
    const filtered = products.filter((_, i) => i !== index);
    setProducts(filtered);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="product__table-form">
      <div className="button__actions">
        <button className="btn-add" onClick={() => setIsModalOpen(true)}>
          + Add
        </button>

        <h2 className="title-product">Products</h2>

        <button
          className="btn-prewview"
          onClick={() =>
            navigate("/preview", { state: { products: products } })
          }
        >
          <Visibility />
          Preview
        </button>
      </div>
      <div className="table-form">
        <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Category</th>
              <th>Name</th>
              <th>quantity</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id}>
                <td>{p.category}</td>
                <td>{p.name}</td>
                <td>{p.quantity}</td>
                <td>{p.price}</td>
                <td>
                  <IconButton onClick={() => handleEdit(i)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(i)}>
                    <Delete />
                  </IconButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AddProduct
          onCancel={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
          defaultValues={editIndex !== null ? products[editIndex] : null}
        />
      </Modal>
    </div>
  );
}
export default Products;

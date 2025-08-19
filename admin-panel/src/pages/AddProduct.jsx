import React from "react";

function AddProduct({ onCancel, onSubmit }) {
  return (
    <form style={styles.form} onSubmit={onSubmit}>
      <h3 style={styles.title}>Edit product</h3>

      <label>Category</label>
      <input type="text" name="categorys" />

      <label>Name</label>
      <input type="text" name="name" />

      <label>Quantity</label>
      <input type="text" name="quantity" />

      <label>Price</label>
      <input type="text" name="price" />

      <label>Hpoto</label>
      <input type="file" name="photo" accept="image/*" />

      <label>Description</label>
      <input type="text" name="description" />

      <div style={styles.buttons}>
        <button type="button" onClick={onCancel} style={styles.cancel}>
          Cancel
        </button>
        <button type="submit" style={styles.submit}>
          Submit
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: {
    marginBottom: "10px",
  },
  buttons: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
  },
  cancel: {
    background: "#6e6e6e",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  submit: {
    background: "#4caf50",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default AddProduct;

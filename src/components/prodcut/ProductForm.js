import axios from "../../api/axios";
import React, { useEffect, useState } from "react";

const ProductForm = ({ edit, editInfo }) => {
  const [taxes, setTaxes] = useState([]);

  // Controlled inputs
  const [name, setName] = useState("");
  const [price, setPrice] = useState(""); // keep as string for input
  const [taxRateId, setTaxRateId] = useState(""); // always a string
  const [category, setCategory] = useState("face"); // default category

  // Fetch taxes
  useEffect(() => {
    const fetchTax = async () => {
      try {
        const { data } = await axios.get("/taxes");
        setTaxes(data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to load taxes");
      }
    };
    fetchTax();
  }, []);

  // Prefill when entering edit mode
  useEffect(() => {
    if (edit && editInfo) {
      setName(editInfo?.name ?? "");
      setPrice(editInfo?.price ?? "");
      const idCandidate =
        editInfo?.taxRateId?._id ??
        editInfo?.taxRate?._id ??
        editInfo?.taxRateId ??
        editInfo?.taxId ??
        "";
      setTaxRateId(idCandidate ? String(idCandidate) : "");
      setCategory(editInfo?.category ?? "face"); // prefill category
    } else {
      setName("");
      setPrice("");
      setTaxRateId("");
      setCategory("face"); // reset category
    }
  }, [edit, editInfo]);

  const handleSubmit = async () => {
    // Basic validation
    if (!name.trim()) return alert("Name is required");
    const priceNum = Number(price);
    if (!priceNum || priceNum <= 0) return alert("Enter a valid price > 0");
    if (!taxRateId) return alert("Please select a tax");
    if (!category) return alert("Please select a category");

    const payload = {
      name: name.trim(),
      price: priceNum,
      taxRateId,
      category,
    };

    try {
      if (edit && editInfo?._id) {
        await axios.put(`/products/${editInfo._id}`, payload);
        alert("Product updated successfully");
      } else {
        await axios.post("/products", payload);
        alert("Product added successfully");
      }
      window.location.reload(); // simple way to refresh list
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to save product"
      );
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <select value={taxRateId} onChange={(e) => setTaxRateId(e.target.value)}>
        <option value="">-- Select Tax --</option>
        {taxes.map((tax) => (
          <option key={tax._id} value={String(tax._id)}>
            {tax.name} - {tax.percentage}%
          </option>
        ))}
      </select>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">-- Select Category --</option>
        <option value="face">Face</option>
        <option value="electronic">Electronic</option>
      </select>

      <button type="button" onClick={handleSubmit}>
        {edit ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;

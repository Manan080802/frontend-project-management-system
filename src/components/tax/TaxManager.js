import React, { useEffect, useState } from "react";
import axios from "../../api/axios";

const TaxManager = () => {
  const [taxes, setTaxes] = useState([]);
  const [name, setName] = useState("");
  const [percentage, setPercentage] = useState("");
  const [editTaxId, setEditTaxId] = useState(null);

  // Fetch taxes
  const fetchTaxes = async () => {
    const res = await axios.get("/taxes");
    setTaxes(res.data);
  };

  useEffect(() => {
    fetchTaxes();
  }, []);

  // Save / Update Tax
  const saveTax = async () => {
    try {
      const payload = { name, percentage: Number(percentage) };

      if (editTaxId) {
        await axios.put(`/taxes/${editTaxId}`, payload);
        alert("Tax updated successfully!");
      } else {
        await axios.post("/taxes", payload);
        alert("Tax added successfully!");
      }

      fetchTaxes();
      setName("");
      setPercentage("");
      setEditTaxId(null);
    } catch (err) {
      alert(err.response?.data?.error || "Error saving tax");
    }
  };

  // Delete Tax
  const deleteTax = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete(`/taxes/${id}`);
    fetchTaxes();
  };

  // Edit Tax
  const editTax = (tax) => {
    setEditTaxId(tax._id);
    setName(tax.name);
    setPercentage(tax.percentage);
  };

  return (
    <div>
      <h2>{editTaxId ? "Edit Tax" : "Add Tax"}</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Tax Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Percentage"
          value={percentage}
          onChange={(e) => setPercentage(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <button type="button" onClick={saveTax} style={{ marginLeft: "10px" }}>
          {editTaxId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      <h2>Tax List</h2>
      <ul>
        {taxes.map((tax) => (
          <li key={tax._id}>
            {tax.name} — {tax.percentage}%
            <button onClick={() => editTax(tax)} style={{ marginLeft: "10px" }}>
              Edit
            </button>
            <button
              onClick={() => deleteTax(tax._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaxManager;

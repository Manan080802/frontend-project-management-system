import React, { useEffect, useState } from "react";
import Header from "../Header";
import axios from "../../api/axios";
import ProductForm from "./ProductForm";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [edit, setEdit] = useState(false);
  const [editInfo, setEditInfo] = useState(null);

  const fetachProducts = async () => {
    const productsData = await axios.get("/products");
    console.log("productsData.data", productsData.data);
    setProducts(productsData.data);
  };

  useEffect(() => {
    fetachProducts();
  }, []);
  const deleteProduct = async (id) => {
    console.log("id", id);
    try {
      await axios.delete(`/products/${id}`);
      alert("Product deleted successfully");
      fetachProducts();
    } catch (error) {
      alert(error.response.data.error);
    }
  };
  const editProduct = async (product) => {
    console.log("product", product);
    setEdit(true);
    setEditInfo(product);
  };
  return (
    <div>
      <Header></Header>
      <div>
        <ProductForm edit={edit} editInfo={editInfo}></ProductForm>
      </div>
      {products.map((product) => (
        <div key={product._id}>
          <h1>
            {product.name} Price: {product.price}
          </h1>
          <button onClick={() => editProduct(product)}>update</button>
          <button onClick={() => deleteProduct(product._id)}>delete</button>
        </div>
      ))}
    </div>
  );
};

export default ProductContainer;

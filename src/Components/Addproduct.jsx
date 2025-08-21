import React, { useState } from 'react'
import axios from 'axios';

const Addproduct = () => {

  const defaultData = {
    name: "",
    image: "",
    description: "",
    price: "",
  }

  const [values, setValues] = useState(defaultData);

  function handleSubmit(e) {
    e.preventDefault();
    console.log(values);

    axios.post('http://localhost:5000/products', values)
      .then((res) => {
        alert("Product Added!");
        setValues(defaultData);
        console.log(res);
      })
      .catch((err) => console.error("Failed to add product", err));
  }

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  return (
    <div className="form-page">
      <form onSubmit={handleSubmit} className="product-form">
        <h1>Add Product</h1>

        <input type="text" name="name" placeholder="Enter product name" onChange={handleChange} />
        <input type="url" name="image" placeholder="Enter image link" onChange={handleChange} />
        <input type="text" name="description" placeholder="Enter description" onChange={handleChange} />
        <input type="number" name="price" placeholder="Enter price" onChange={handleChange} />

        <button type="submit">Save Product</button>
      </form>
    </div>
  )
}

export default Addproduct;

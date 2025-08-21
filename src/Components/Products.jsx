import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Products = () => {

    const [value,setValue] = useState([])
    const [price,setPrice] = useState()
    const [updateID,setUpdateId] = useState(null)

    function fetchData()
    {
        axios.get('http://localhost:5000/products')
        .then((res)=>setValue(res.data))
        .catch((err)=>console.log(err))
    }

    useEffect(()=>{ 
        fetchData();
    },[])

    function handleEdit(id,price)
    {
        setUpdateId(id)
        setPrice(price)
        console.log(id,price)
    }
   
    function handleUpdate()
    {
        axios.patch(`http://localhost:5000/products/${updateID}`,{price})
        .then((res)=>{
            fetchData();
            console.log(res)
        })
        .catch((err)=>console.log(err))
    }

    function handleDelete(id)
    {
        axios.delete(`http://localhost:5000/products/${id}`)
        .then((res)=>{
            fetchData();
            console.log(res)})
        .catch((err)=>console.log(err))
    }

  return (
    <>

    <h6>Edit Detail</h6>

    <input type="text" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder='Update Price'/>
    <button onClick={handleUpdate}>Update</button>
    


<div className="products-container">

    <h1>Products</h1>
    
        <div className="products-grid">
          {value.map((el) => (
            <div className="product-card" key={el.id}>
              <img src={el.image} alt={el.description} />

              <h3>{el.name || `Product ${el.id}`}</h3>
              <h4>₹{el.price}</h4>
              <p>{el.description}</p>

              <div className="actions">
                <button onClick={() => handleEdit(el.id, el.price)}>Edit</button>
                <button onClick={() => handleDelete(el.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
    </div>
    </>
  )
}

export default Products
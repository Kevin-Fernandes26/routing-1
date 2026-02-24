import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios";

function Products() {
    
    const { id } = useParams();
    const[products,setProducts]=useState(null)

    const fetchProducts= async ()=>{
    try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      console.log(response.data);
    }
    catch(error){
      console.log("LOL");
      
    }
      
    }

    useEffect(()=>{
      fetchProducts()
    },[])
    

    // https://fakestoreapi.com/products/3

  return (
    <div><h1><i>Products { id }</i></h1></div>
  )
}

export default Products
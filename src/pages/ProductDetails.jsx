import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Products from '../data/Product';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';


function ProductDetails() {
    const {id}=useParams();
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const product=Products.find((item)=>
    (item.id===Number(id)));
    function handleAddToCart(){
   dispatch(addToCart(product))
   alert("product add to the cart")
    }
  return (
    <div>
        <button onClick={()=>navigate(-1)}
         style={{
                marginBottom:"15px",
                padding:"6px 12px",
                cursor:"pointer",
            }}>back</button>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <button onClick={handleAddToCart}
        style={{
            padding:"10px 15px",
            background:"#ff6600",
            color:"white",
            border:"none",
            cursor:"pointer"
        }}
        
        >Add to Cart</button>
    </div>
  )
} 

export default ProductDetails
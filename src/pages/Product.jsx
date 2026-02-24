import React from 'react';
import Products from '../data/Product.js';
import { Link } from 'react-router-dom';
import './Product.css';
function Product() {
  return (
   <>
   <div className='product-container'>
   {
    Products.map((product)=>(
      <div key={product.id} className='product-card'>
        <h3>{product.name}</h3>
        <p>price:{product.price}</p>
       <Link to ={`/productDetails/${product.id}`}>
        <button>view Details</button>
       </Link>

        </div>
    )
     
    

    )

   }
   </div>
   </>
  )
}

export default Product
import React from 'react';
import { useSelector } from 'react-redux';

function Cart() {
     const cartItems=useSelector((state)=>state.cart.items)
     if(cartItems.length===0){
        return <h2>your cart is empty</h2>
     }
     const totalAmount=cartItems.reduce((sum,item)=>sum+item.price,0)
  return (
    <div style={{
        maxWidth:"700px"
    }}>
        <h1>CartItems</h1>
        {cartItems.map((item,index)=>(
            <div key={index}
             style={{
                background:"white",
                padding:"15px",
                marginBottom:"10px",
                borderRadius:"6px"
            }}>
<h3>{item.name}</h3>
<p>{item.price}</p>
            </div>
        ))}

<hr />
<h2>total Amount: {totalAmount}</h2>
    </div>
  )
}

export default Cart
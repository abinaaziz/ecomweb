'use client'

import { useContext } from 'react'
import { CartContext } from '../../../context/CartContext'
import { useRouter } from 'next/navigation'


export default function CartPage() {
  const { cart } = useContext(CartContext)
  const router=useRouter()

  return (
    <div>
      <h1>Cart</h1>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col text-centerd d-flex justify-content-center gap-2 '>
            {
              cart.map((item)=>{
                return(
                    <div className='card h-100' style={{width:"18rem"}}>
              <img src={item.images} className="card-img-top" alt="" 
                     style={{height:'200px',objectFit:'contain'}} />
                       <div className="card-body" >
                         <p className="card-title">{item.title}</p>
    <h5 className='card-price'>₹{item.price}</h5>
    <p className="Quantity:"> Count:{item.quantity}</p>
    <h6 className="Total: ">Total:{item.price * item.quantity}</h6>
     <button className="btn btn-primary  gap-2">Buy Now</button>
       <button className="btn btn-primary" onClick={()=>
        window.history.go(-2)
       }>Continue Shopping</button>


             </div>
             </div>


                )
              })
            }
           
            
          </div>

        </div>

      </div>

 </div>
  )
}

      













      // {cart.map(item => (
      //   <div key={item.id}>
      //     <p>{item.title}</p>
      //     <p>₹{item.price}</p>
      //     <p>Qty: {item.quantity}</p>
      //   </div>
      // ))}
   
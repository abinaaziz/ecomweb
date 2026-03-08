//[]square bracket---passing dynamically using id

import React, { Suspense } from 'react'
import { Productservice } from '../../../Service/Productservice'
import Productnavigations from './Productnavigations'

async function Detail(props:any) {
  const param= await props.params
  const id = param.ProductID

  const product = await Productservice.getproductbyid(id)

 

  return (
    <div>
      
       <div className='container-fluid'>
        <h1>Product Details</h1>
            <div className='row'>
                <div className='col  text-centerd d-flex justify-content-center gap-1 '>
                     <div className='card h-100' style={{width:"18rem"}}>
                    <img src={product.images[0]} className="card-img-top" alt="" 
                     style={{height:'200px',objectFit:'contain'}}  />
  <div className="card-body" >
    
    <h5 className="card-title">{product.title}</h5>
    <h5 className='card-price'>₹{product.price}</h5>
    <h6 className="card-category">{product.category}</h6>
    <p >{product.description}</p>
    <b>⭐  {product.rating}</b>



    {/* <b>⭐  {product.rating?.rate} ({product.rating?.count} ratings)</b>
    */}
         <Productnavigations product={product}></Productnavigations>

   

    
     {/* <button className="btn btn-primary me-4" onClick={buttonClick}>
  Add to cart
</button>

   <button className="btn btn-primary" onClick={cancel}>
 Cancel
</button> */}

  </div>  
  </div>
                     
                      </div>

                </div>

            </div>






    </div>
   


       
  )
}

export default Detail
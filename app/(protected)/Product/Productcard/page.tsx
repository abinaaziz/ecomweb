import Link from 'next/link'
import React from 'react'

// Define Product  structyre type
interface Product {
  id: number
  title: string
  price: number
  images: string[]
}

// Define structure of props given to ProductCard
//here props name is prod
//typeof prod is product

interface ProductCardProps {
  prod: Product
}

function Productcard({ prod }: ProductCardProps) {
    // const prop=props.prod
  return (
    <div>

      {/* <div className='col p-3 mx-2 mb-4 text-centerd d-flex flex-wrap gap-2'> */}
                             <div className='card h-100' style={{width:"13rem"}}>
                                 <Link href={'/Product/'+prod?.id}> <img src={prod?.images?.[0]} className="card-img-top" alt="" style={{height:'100px',objectFit:'contain'}}/></Link>
                                    
                                     <div className="card-body">
                                         <p className="card-title text-truncate">{prod?.title}</p>
                                         <h6 className='card-price'> ₹{prod?.price}</h6>

                                     </div>
                             </div>



                         </div>
                      
    // </div>
  )
}

export default Productcard

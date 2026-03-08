import React from 'react'
import { Productservice } from '../../Service/Productservice'
import Productcard from './Productcard/page'


//interface----------
//to define the structure of data.

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  images: string[]
}
async function page() {

  

  //here calling getallpdts from pdt service page...code refactoring
  //hereproducts is a variable ---pdt[] came from interface
    const products:Product[]=await Productservice.getAllProducts()
  return (


    <div className="container ">
  <div className="row">
    <h1 className='text-center'>Product List</h1>
    {products.map((p:any)=>(
      <div className="col-3 col-md-4 col-lg-3 mb-2 mt-2 ">
        <Productcard prod={p} />
      </div>
    ))}
  </div>
</div>

  

     )
}

export default page


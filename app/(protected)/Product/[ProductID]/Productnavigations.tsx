
'use client'
import React, { useContext } from 'react'
import { useRouter } from 'next/navigation'
import { CartContext ,CartItem} from '../../../../context/CartContext'

interface Props {
  product: CartItem
}

function Productnavigations({ product }: Props) {
    
    
const { addToCart } = useContext(CartContext)

  const router = useRouter()
  
  const handleclick=()=>{

    addToCart({
    id: product.id,
    title: product.title,
    price: product.price,
    images: product.images,
    quantity: 1,
  })
 router.push('/cart')
}
  return (
    <div>
        <button className="btn btn-primary me-4" onClick={handleclick}>Add to cart</button>

        <button className="btn btn-primary"  onClick={()=>(
            router.back()
        )}>Cancel</button>
    
    </div>
  )
}

export default Productnavigations
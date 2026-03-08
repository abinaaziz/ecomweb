//creating a Cart system using React Context.
//context is aglobal store


'use client'
//run in the browser--so its a Client Component.

import React, { createContext, useState, ReactNode } from 'react'

//structure of cart item
export interface CartItem {
  id: number
  title: string
  price: number
  images: string
  quantity: number
}

interface CartContextType {

  //array of cart items
  cart: CartItem[]
  //function to add item
  addToCart: (item: CartItem) => void
}


//this creates a global storage box.--for cart and addtocart
export const CartContext = createContext<CartContextType>({
  cart: [],
  addToCart: () => {}
})


//This component wraps your whole app.
export const CartProvider = ({ children }: { children: ReactNode }) => {

  //This creates the cart state.----creates empty array
  const [cart, setCart] = useState<CartItem[]>([])

  //When user clicks “Add to Cart”, this runs.
  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      //If product already in cart:
      const existing = prev.find((p) => p.id === item.id)

      if (existing) {
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      }

      return [...prev, item]
    })
  }

  return (
    //The cart manager
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  )
}
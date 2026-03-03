
'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useContext } from 'react'
import './Navbar.css'
import { CartContext } from '@/context/CartContext'

function Navbar() {
  //pathname--helps to show the active pages
const pathname=usePathname()
const router=useRouter()

 const {cart}=useContext(CartContext)

 // total items (including quantity)
 //calculates total items.
  const cartCount= cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const Logout=()=>{
  
       localStorage.removeItem('token')

      router.replace('/Login')

    
  }

  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid gap-2" style={{backgroundColor:'orange'}}>

    <img src={'.././images/logo-1.jfif'} height={50}/>
    {/* <a className="navbar-brand" href="/">Home</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button> */}
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
       
        <li className="nav-item">

          <Link href={"/"} className={`link nav-link ${pathname==='/'? 'active':''} `} aria-current="page">Home</Link>

              {/* <a className="nav-link active" aria-current="page" href="/">Home</a> */}
        </li>

       
       
 <li className="nav-item">
               <Link href={".././about"} className={`link nav-link ${pathname==='.././about'? 'active':''} `} aria-current="page">About Us</Link>


          {/* <a className="nav-link active" aria-current="page" href="/about">About</a> */}
        </li>
<li className="nav-item">
               <Link href={".././contact"} className={`link nav-link ${pathname==='.././contact'? 'active':''} `} aria-current="page">Contact Us</Link>

</li>



        <li className="nav-item">
           <Link href={"/Product"} className={`link nav-link ${pathname==='/Product'? 'active':''} `} aria-current="page">Product</Link>


          {/* <a className="nav-link active" href="/Product">Product</a> */}
        </li>
         <li className="nav-item">

           <Link href={"/cart"} className={`link nav-link ${pathname==='/cart'? 'active':''} `} aria-current="page">Cart
           
             {cartCount> 0 && (
        <span className="badge bg-danger position-absolute top-30 start-25 translate-middle">
          {cartCount}
        </span>
      )} 
           
           </Link>

          {/* <a className="nav-link active" href="/cart">Cart</a> */}
        </li>



        {/* <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
       */}
      
      </ul>

      
      <form className="d-flex align-items-center ms-auto gap-2" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>

         <button className="btn btn-danger"onClick={Logout} type="submit">
              Logout
            </button> 
      </form>
    </div>
  </div>
</nav>
      
    </div>
  )
}

export default Navbar

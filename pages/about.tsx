//page routing does NOT always use use client because pages are Server Components by default.

import React from 'react'
import Navbar from '../app/Components/Navbar'
import { useEffect } from 'react'
import { useRouter } from 'next/router'

function about() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.replace('/Login')
    }
  }, [])
  return (
    <div>
   
     <div className='container-fluid'>
       <Navbar></Navbar>

            <div className='row'>

                <div className='col text-centered'>
                     <h1 >About Us</h1>
                      <img src='../images/a1.jfif' height={'500'}/>
                      <p>The Everlane About page does an excellent job of explaining why shoppers should choose them over their competitors.
</p>
<p>The interesting layout of the page combines text and images to share details about the manufacturing process and allay concerns customers might have about ethical issues related to product production.
</p>
<p>Everlane even shares information on how much their clothes cost to make and other financial details to impress shoppers with their transparency.
</p>
<p>If you sell products that are higher priced than your competitors, the Everlane About Us page demonstrates how you can win over hesitant customers.</p>
 

                </div>

            </div>
             </div>
    </div>
  )
}

export default about

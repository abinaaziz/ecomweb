import React from 'react'
import Navbar from '../app/Components/Navbar'
import { useEffect } from 'react'
import { useRouter } from 'next/router'

function contact() {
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
            <div className='row mt-4'>
                <div className='col'>
                    <h1>Connect Now</h1>
                    <div className='line mt-4'>
                        <p>Feel free to reachout for enquries,support as the below</p>

                    </div>

                      </div>   
                         </div>

                         <div className='row mt-2'>

                             <div className='col-auto'>
                                    <i className="bi bi-telephone-fill fs-3 text-success  "></i>
                                  </div>
                                  
                            
                                  <div className='col-md-4'>
                                    <h2 className='text-dark bg-white'>Phone number</h2>
                                    <p>  +918848910217</p>
                                    <p>  +919633446445</p>
                                    <p>  +919447067093</p>


                                  </div>
                                  <div className='col-auto'>
                                    <i className="bi bi-envelope-fill fs-3 text-success"></i>
                                  </div>
                                  
                                    <div className='col-md-4'>
                                         <h2 className='text-dark bg-white'>Email</h2>
                                         <p> enquiry@my-app.com</p>


                                    </div>
                                   

                            </div>  
                             </div>


      
    </div>
  )
}

export default contact

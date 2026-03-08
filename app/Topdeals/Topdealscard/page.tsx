import React from 'react'

function Topdealscard(props:any) {

    const prop=props.array1
  return (
    <div>
         <div className='card h-100' style={{width:"13rem"}}>
  <img src={prop?.image} className="card-img-top" alt="" style={{height:'100px',objectFit:'contain'}} />
  <div className="card-body" >
    <p className="card-title">{prop?.title}</p>
    <h6 className='card-price'>{prop?.price}</h6>

    <a href="#" className="btn btn-primary">Buy Now</a>
  </div>
</div>

      
    </div>
  )
}

export default Topdealscard

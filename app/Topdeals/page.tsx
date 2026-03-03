import React from 'react'
import Topdealscard from './Topdealscard/page'


function Topdeals() {


       var array=[
  {
    "id": 1,
    "title": "Blush",
    "price": "From ₹500",
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": ".././images/blush.webp",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  },
  {
    "id": 2,
    "title": "Camera",
    "price": "From ₹2000",
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "category": "men's clothing",
    "image": ".././images/camera.webp",
    "rating": {
      "rate": 4.1,
      "count": 259
    }
  },
  {
    "id": 3,
    "title": "Grocery",
    "price": "From ₹250",
    "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
    "category": "men's clothing",
    "image": ".././images/grocery.webp",
    "rating": {
      "rate": 4.7,
      "count": 500
    }
  },
  {
    "id": 4,
    "title": "Airpod",
    "price": "From ₹900",
    "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    "category": "men's clothing",
    "image": ".././images/headset.webp",
    "rating": {
      "rate": 2.1,
      "count": 430
    }
  },
  {
    "id": 5,
    "title": "Accessories",
    "price": "From ₹5000",
    "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
    "category": "jewelery",
    "image": ".././images/home.webp",
    "rating": {
      "rate": 4.6,
      "count": 400
    }
  },
  {
    "id": 6,
    "title": "Mobile Phone ",
    "price": "From ₹8000",
    "description": "Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    "category": "jewelery",
    "image": ".././images/mobile.webp",
    "rating": {
      "rate": 3.9,
      "count": 70
    }
  }
 
  
]

  return (
    <div>

          <div className='container-fluid'>
         <h3>Top Deals</h3>
         <div className='row'>
            <div className='col p-3 mx-2 mb-4 text-centerd d-flex flex-wrap gap-4 '>
                {
                    array.map((p)=>{
                        return(
                        <Topdealscard array1={p} ></Topdealscard>
                        )
                    })
                }


            </div>

         </div>



        </div>
      
    </div>
  )
}

export default Topdeals

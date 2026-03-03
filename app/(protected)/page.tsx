
//(protected) in bracket---route group--not shown inurl
import Image from "next/image";
import Carousel from '../Components/Carousel'
import Footer from "../Components/Footer";
import Topdeals from "../Topdeals/page";
import Protectedhome from'../Components/Protectedhome'
// import contact from "../pages/contact";


export default function Home() {
  return (

     <Protectedhome>
    <div>
     
   
     <div className="container-fluid">
      <div className="row px-5">
        
        
        <div className="col">
          <img src='.././images/minutes.webp'></img>
          <h6>Minutes</h6>

        </div>

        <div className="col">
          <img src='.././images/fashion1.webp'></img>

          <h6>Fashion</h6>

        </div>

        
               <div className='col'>

            <img src='.././images/mobile.webp'></img>
            
            <h6>Mobile</h6>
            
             </div>

               <div className='col '>

            <img src='.././images/watch.webp' height={70}></img>
          <h6>Watches</h6>
             </div>
               <div className='col '>

            <img src='.././images/tvunits.webp' height={70}></img>
            <h6>Tv units</h6>
             </div>

              <div className='col '>

            <img src='.././images/projector.webp'height={70}></img>
            <h6>Projector</h6>
             </div>
              <div className='col '>

            <img src='.././images/home.webp'></img>
           <h6>Accessories</h6>
             </div>
              <div className='col '>

            <img src='.././images/electronics.webp'></img>
           <h6>Electronics</h6>
             </div>
              <div className='col '>

            <img src='.././images/wallclocks.webp' height={60}></img>
           <h6>Wall Clocks</h6>
             </div>
             

      </div>

     </div>
     <Carousel></Carousel>
     <Topdeals></Topdeals>
     <Footer></Footer>
    </div>
 
    </Protectedhome>
  );
}

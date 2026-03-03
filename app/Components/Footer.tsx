import React from 'react'
import './Footer.css'

function Footer() {

    var style1={
        color:'gray',
        fontSize:'large',
        
        
    }
  return (
    <div >

        <div className="foot">
            
            <p style={style1}><b>About</b></p>

            <p style={style1}><b>GroupCompany</b></p>
             <p style={style1}><b>Help</b></p>

          <p style={style1}><b>Contact Us</b></p>
             <p style={style1}><b>Creers</b></p>

            <p style={style1}><b>Information</b></p>
             <p style={style1}><b>Terms of Use</b></p>

                         <p style={style1}><b>Security</b></p>
             <p style={style1}><b>Privacy</b></p>


           
          </div>

      
    </div>
  )
}

export default Footer

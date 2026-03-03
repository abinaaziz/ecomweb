'use client'

export default function Carousel() {
  return (
    <div id="carouselExample" className="carousel slide"  data-bs-ride="carousel">

 {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
      </div>


      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="../../images/c1.webp"
            className="d-block w-100"
            alt="Slide 1"
          />
        </div>

        <div className="carousel-item">
          <img
            src="../../images/c2.webp"
            className="d-block w-100"
            alt="Slide 2"
          />
        </div>

         <div className="carousel-item">
          <img
            src="../../images/c3.webp"
            className="d-block w-100"
            alt="Slide 2"
          />
        </div>

      </div>

       <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>


    </div>
  )
}
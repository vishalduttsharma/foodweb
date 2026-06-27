import Cardlist from '../compoenet/Cardlist'
import Footer from '../compoenet/Footer'
import Form from '../compoenet/Form'
import Imgtext from '../compoenet/Imgtext'
import Test from '../compoenet/Test'
export default function Home() {


  return (
   <>
   <div id="homeslide">
<div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel"  >

  <div className="carousel-inner" id="imgp">


    <div className="carousel-item active" id="img1" data-bs-interval="10000" >
      <img src="/homesideimg/1.png"   className="d-block w-100" alt="..."  />
    </div>




    <div className="carousel-item"   id="img2" data-bs-interval="2000" >
      <img src="/homesideimg/2.png" className="d-block w-100" alt="..." />
    </div>




    <div className="carousel-item"   id="img3" >
      <img src="/homesideimg/3.png" className="d-block w-100" alt="..."  />
    </div>




  </div>






  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  </div>
<Imgtext/>
<Test/>
{/* <div style={{height:"200%", width:"100%",marginTop:"10px"}}> <h1 style={{color:"red"}}><marquee behavior="" direction="" > hello foody are you.. hungry so do'not wait just Order here ... fassssstt</marquee></h1></div> */}
<Cardlist/>
<Form/>
<Footer/>

   </>
  )
}


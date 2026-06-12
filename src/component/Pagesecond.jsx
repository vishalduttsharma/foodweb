export default function Pagesecond(props) {
  return (
    <div>
        <div class="container text-center" >
  <div class="row float-end  d-flex flex-row justify-content-between" style={{ width:"90vw" , height:"80vh"}}>
 <span id="sidetext"  className="col-12 col-sm-6 mt-5 " >
<h1 className=" mt-5 ">
  {props.title1}
</h1>

<h5 className=" mt-5 ">
 {props.title2}
</h5>

<p className=" mt-5 ">
{props.para}
</p>

<button style={{height:"11%", width:"100%" ,borderRadius:"10px 10px 10px 10px", background:" #FFD700 " ,color:"black"}} className=" mt-5 ">
  ORDER <span>NOW</span>
</button>
   </span>

   <span id="sideimg" className="col-12 col-sm-6" style={{height:"85%",width:"38%"}}>
    <img src={props.url} alt="" style={{height:"100%",width:"100%"}} />
   </span>
  
  </div>
</div>
    </div>
  )
}

export default function Form() {
  return (
    <>

    <div class="container text-center p-5 " style={{height:"550px" , marginBottom:"100px"}}>
  <div class="row">
    
    {/* part 1 */}
<div className="col-lg-6" style={{height:"550px"}} >
    <img src="/dosa/2.png"  style={{height:"100%",objectFit:"contain"}} alt="" />
</div>



{/* part2 */}
<div className="col-lg-6">
<h5 className="mb-5 bg-dark text-white p-4 "> HAVE A  ANY QUARY ? </h5>
<form action="">
<div className="row">


    <div className="col-12">
        <input type="text" placeholder="NAME" className=" form-control  mb-5"/>
    </div>
    <div className="col-lg-6">
        <input type="text" placeholder="Email"className=" form-control  mb-5"/>
    </div>
    <div className="col-lg-6">
        <input type="text" placeholder="phone" className=" form-control  mb-5"/>
    </div>

    <div className="col-lg-6">
        <input type="text" placeholder="address" className=" form-control  mb-5" />
    </div>
     <div className="col-lg-6">
        <input type="text" placeholder="pincode"className=" form-control  mb-5" />
    </div>

     <div className="col-12">
       <textarea name="text" id="" placeholder=" enter msg.." className=" form-control mb-5"></textarea>
    </div> 
    <button className=" form-control mb-5 bg-dark text-white"> submit</button>
</div>


</form>

</div>

    </div>
</div>
    
    </>
  )
}

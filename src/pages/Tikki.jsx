import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";
export default function Tikki() {
  return (
   <>
 <div id="tikkipage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/tikki/1.png"
    title1="The Ultimate Tikki Experience"
    title2="Crispy Outside, Flavorful Inside"
    para="Our freshly prepared tikki is packed with aromatic spices and premium ingredients, offering an irresistible combination of crunch and taste."
  />
</div>

<div id="tikkipage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/tikki/2.png"
    title1="Spice Up Every Bite"
    title2="Made Fresh For True Food Lovers"
    para="Enjoy the rich flavors of perfectly cooked tikki, crafted to satisfy your cravings and leave a lasting impression with every bite."
  />
</div>
   </>
  )
}

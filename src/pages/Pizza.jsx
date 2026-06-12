import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";
export default function Pizza() {
  return (
   <>
<div id="pizzapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/pizza/1.png"
    title1="The Ultimate Pizza Experience"
    title2="Cheesy, Fresh & Oven-Baked to Perfection"
    para="Enjoy delicious pizzas loaded with premium cheese, fresh toppings, and rich flavors. Every slice is baked to perfection, delivering a mouthwatering experience that keeps you coming back for more."
  />
</div>

<div id="pizzapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/pizza/2.png"
    title1="Every Slice Tells A Story"
    title2="Made Fresh, Served Hot, Loved Always"
    para="From classic favorites to loaded specialties, our pizzas are crafted with the finest ingredients and baked with passion to satisfy every craving."
  />
</div>
   </>
  )
}

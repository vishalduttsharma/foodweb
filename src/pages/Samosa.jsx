import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";
export default function Samosa() {
  return (
    <div>
     <div id="samosapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/samosa/1.png"
    title1="The Perfect Samosa Delight"
    title2="Golden, Crispy & Full Of Flavor"
    para="Experience the authentic taste of freshly fried samosas filled with perfectly spiced ingredients, creating a crunchy and satisfying bite every time."
  />
</div>

<div id="samosapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/samosa/2.png"
    title1="A Snack You'll Never Forget"
    title2="Traditional Taste, Modern Cravings"
    para="Prepared using authentic recipes and premium ingredients, our samosas deliver the perfect balance of spice, crunch, and deliciousness."
  />
</div>
    </div>
  )
}

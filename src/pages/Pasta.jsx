import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";
export default function Pasta() {
  return (
    <>
   <div id="pastapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/pasta/1.png"
    title1="A Taste Of Italian Perfection"
    title2="Creamy, Rich & Bursting With Flavor"
    para="Enjoy freshly prepared pasta tossed in delicious sauces and premium ingredients, creating a comforting and satisfying meal."
  />
</div>

<div id="pastapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/pasta/2.png"
    title1="Crafted For Pasta Lovers"
    title2="Authentic Recipes, Unforgettable Taste"
    para="From creamy delights to savory classics, every bowl of pasta is prepared with passion to deliver a truly exceptional dining experience."
  />
</div>
    </>
  )
}

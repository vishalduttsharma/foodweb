import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";
export default function Burger() {
  return (
     <>
      <div id="homepage"  style={{backgroundColor:"black",color:"yellow", height:"100vh",width:"100vw"}}>
   <Pagefirst  url="/burger/doublechees.png"  title1="The Ultimate Burger Experience" title2="Fresh, Juicy & Irresistibly Delicious Burgers"  para="<p>Enjoy handcrafted burgers made with juicy patties, fresh vegetables, and signature sauces that create an unforgettable flavor in every bite.</p>"/>
      </div>
     
         <div id="homepage"  style={{backgroundColor:"black",color:"yellow", height:"100vh",width:"100vw"}}>
   <Pagesecond
   url="/burger/tamato.png"  title1="Bite Into Happiness With Every Burger"  title2="Crafted for Cravings, Made for Memories"  para="<p>
     Experience the taste of perfection with our handcrafted burgers, made from the finest ingredients and packed with bold flavors. From the first bite to the last, every burger is designed to bring comfort, satisfaction, and pure food happiness.
   </p>"
   />
      </div>
       </>
  )
}

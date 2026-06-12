import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";

export default function Momos() {
  return (
    <>
   <div id="momospage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/momos/1.png"
    title1="Steamed To Perfection"
    title2="Soft, Juicy & Packed With Flavor"
    para="Discover delicious momos filled with fresh ingredients and authentic seasonings, carefully prepared to deliver a delightful taste experience."
  />
</div>

<div id="momospage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/momos/2.png"
    title1="Wrapped With Love"
    title2="Fresh Ingredients, Amazing Taste"
    para="Every momo is handcrafted with care and served hot, bringing together the perfect blend of texture, flavor, and satisfaction."
  />
</div>
    </>
  )
}
